/**
 * src/api/chat.api.ts
 *
 * - Full type-error coverage: All network rejections wrapped in ChatApiError.
 * - Shared Logger: Uses structured metadata, avoids raw PII/payloads.
 * - No SSE Auto-Retry: SSE streaming uses XHR instead of fetch (React Native limitation).
 * - No 'any' types: Uses RawStreamPayload interface.
 */
import { logger } from '../utils/logger';
import { fetchWithRetry } from './retry';
import { ChatApiError } from './chat.error';
import {
  CHAT_ENDPOINTS,
  CHAT_ERRORS,
  CHAT_LOG_LABELS,
  CHAT_LOG_REASONS,
} from '../constants/apiConstants';
export { ChatApiError } from './chat.error';
import type {
  BotResponse,
  ChatConfig,
  RichContentType,
} from '../types/chat.types';
import { APIS } from './config';

interface RawStreamPayload {
  messages?: string[];
  richContent?: {
    type: string;
    [key: string]: unknown;
  };
  done?: boolean;
}

// --- Internal Logic ---

const SUPPORTED_RICH_TYPES: RichContentType[] = [
  'chips',
  'info',
  'description',
  'carousel',
  'accordion',
  'image',
  'video',
];

function isDisplayable(data: RawStreamPayload): boolean {
  const hasText = data.messages?.some((msg: string) => msg.trim().length > 0);
  const hasRichContent =
    data?.richContent?.type &&
    SUPPORTED_RICH_TYPES.includes(data?.richContent?.type as RichContentType);
  return Boolean(hasText || hasRichContent);
}

/**
 * Parses a single complete SSE event (already split on \n\n by the accumulator)
 * and fires the onMessage callback if the payload is displayable.
 * Throws only when the event is complete but contains invalid JSON.
 */
function parseSSEChunk(
  event: string,
  context: string,
  onMessage: (msg: BotResponse) => void,
): void {
  if (!event.startsWith('data: ')) return;
  const eventData = event.slice(6).trim();
  if (eventData === 'done' || eventData === '[DONE]' || eventData === '')
    return;

  try {
    const data: RawStreamPayload = JSON.parse(eventData);
    if (data.done) return;
    if (isDisplayable(data)) {
      onMessage({
        text: data?.messages?.join(' ') || '',
        richContent: data?.richContent as BotResponse['richContent'],
      });
    }
  } catch {
    // Avoid logging raw chunk content (PII leak prevention)
    logger.error(CHAT_LOG_LABELS.SSE_PARSE_FAILURE, {
      context,
      reason: CHAT_LOG_REASONS.MALFORMED_JSON,
      endpoint: CHAT_ENDPOINTS.MESSAGE_STREAM,
    });
    throw new ChatApiError('STREAM_FAILURE', CHAT_ERRORS.SSE_PARSE_FAILURE);
  }
}

// --- Exported API Functions ---

/**
 * Fetches bot configuration from the proxy.
 * Uses retry logic since this is a standard HTTP request (not streaming).
 */
export async function fetchConfig(context: string): Promise<ChatConfig> {
  try {
    const resp = await fetchWithRetry(APIS.FETCH_THEME + `/${context}`);
    if (!resp.ok) {
      logger.error(CHAT_LOG_LABELS.CONFIG_FETCH_FAILED, {
        context,
        status: resp.status,
      });
      throw new ChatApiError(
        'CONFIG_FETCH',
        `HTTP ${resp.status}: ${CHAT_ERRORS.CONFIG_FETCH_HTTP}`,
      );
    }
    const payload = await resp.json();
    if (!payload.name || !payload.defaultThemeId || !payload.themes) {
      throw new ChatApiError('CONFIG_FETCH', CHAT_ERRORS.CONFIG_FETCH_INVALID);
    }
    return payload;
  } catch (err) {
    if (err instanceof ChatApiError) throw err;
    throw new ChatApiError('CONFIG_FETCH', CHAT_ERRORS.CONFIG_FETCH_NETWORK);
  }
}

/**
 * Shared XHR streaming logic used by both sendMessage and sendEvent.
 * Handles incremental SSE chunk reading, error detection, and stream completion.
 */
function streamViaXhr(
  body: any,
  context: string,
  onMessage: (msg: BotResponse) => void,
): Promise<void> {
  return new Promise((resolve, reject) => {
    const xhr = new XMLHttpRequest();
    xhr.open('POST', APIS.SEND_MESSAGE + `/${context}`);
    xhr.setRequestHeader('Content-Type', 'application/json');
    // accumulator buffers partial SSE events across XHR reads.
    // SSE events are delimited by \n\n; a chunk boundary may split an event.
    let accumulator = '';
    let processedLength = 0;

    xhr.onreadystatechange = () => {
      // LOADING = actively receiving data, DONE = stream finished
      if (
        xhr.readyState === XMLHttpRequest.LOADING ||
        xhr.readyState === XMLHttpRequest.DONE
      ) {
        // Slice only the new chunk since last read to avoid reprocessing
        const newChunk = xhr.responseText.slice(processedLength);
        processedLength = xhr.responseText.length;

        if (newChunk) {
          accumulator += newChunk;
          // Split on \n\n to isolate complete SSE events.
          // The last element may be an incomplete event — preserve it.
          const events = accumulator.split('\n\n');
          accumulator = events.pop() ?? '';

          for (const event of events) {
            try {
              parseSSEChunk(event, context, onMessage);
            } catch (err) {
              xhr.abort();
              reject(err);
              return;
            }
          }
        }

        if (xhr.readyState === XMLHttpRequest.DONE) {
          if (xhr.status === 0) {
            // Status 0 means the request was aborted or network failed
            reject(
              new ChatApiError(
                'STREAM_FAILURE',
                CHAT_ERRORS.STREAM_CONNECTION_FAILED,
              ),
            );
          } else if (xhr.status < 200 || xhr.status >= 300) {
            logger.error(CHAT_LOG_LABELS.STREAM_REQUEST_FAILED, {
              endpoint: CHAT_ENDPOINTS.MESSAGE_STREAM,
              context,
              status: xhr.status,
            });
            reject(
              new ChatApiError('STREAM_FAILURE', `Server error: ${xhr.status}`),
            );
          } else {
            resolve();
          }
        }
      }
    };

    xhr.onerror = () => {
      reject(
        new ChatApiError(
          'STREAM_FAILURE',
          CHAT_ERRORS.STREAM_CONNECTION_FAILED,
        ),
      );
    };

    xhr.send(JSON.stringify(body));
  });
}

/**
 * Sends a user message and streams the bot response via SSE.
 *
 * React Native does not support response.body.getReader() (Web Streams API),
 * so we use XMLHttpRequest which supports incremental response reading via
 * onreadystatechange. This achieves the same real-time streaming behaviour.
 */
export function sendMessage(
  userText: string,
  context: string,
  sessionId: string,
  liveAgent: boolean,
  onMessage: (msg: BotResponse) => void,
  contextParams?: any,
): Promise<void> {
  return streamViaXhr(
    { userText, sessionId, parameters: contextParams, liveAgent },
    context,
    onMessage,
  );
}

/**
 * Triggers a named Dialogflow event and streams the bot response via SSE.
 *
 * Unlike sendMessage, this does not send user text. Instead it triggers a
 * specific Dialogflow intent by event name (e.g. "WELCOME", "START_OVER").
 * Used to programmatically start or reset a conversation without user input.
 */
export function sendEvent(
  event: string,
  context: string,
  sessionId: string,
  onMessage: (msg: BotResponse) => void,
  contextParams?: Record<string, unknown>,
): Promise<void> {
  return streamViaXhr(
    { event, sessionId, parameters: contextParams },
    context,
    onMessage,
  );
}
