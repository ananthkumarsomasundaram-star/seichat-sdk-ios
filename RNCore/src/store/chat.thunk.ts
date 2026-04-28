/// <reference lib="dom" />
import type { AppDispatch } from './store';
import { sendMessage, sendEvent, ChatApiError } from '../api/chat.api';
import { CHAT_ERRORS } from '../constants/apiConstants';
import {
  sendMessageStarted,
  messageAdded,
  messageUpdated,
  sendMessageSucceeded,
  sendMessageFailed,
} from './slices/chatSlice';

/**
 * Generates a unique ID for messages using the Web Crypto API.
 * crypto.randomUUID() is available in React Native 0.73+ via Hermes.
 */
function generateId(): string {
  return crypto.randomUUID();
}

/**
 * Thunk to handle sending a user message and managing the SSE stream.
 * Maps ChatApiErrors to Redux state for user feedback.
 */
export const handleSendMessage =
  (
    userText: string,
    context: string,
    sessionId: string,
    liveAgent: boolean,
    contextParams?: Record<string, unknown>,
  ) =>
  async (dispatch: AppDispatch) => {
    try {
      // 1. Set loading and clear old errors
      dispatch(sendMessageStarted());

      // 2. Add user message immediately
      dispatch(
        messageAdded({
          id: generateId(),
          role: 'user',
          text: userText,
          timestamp: new Date().toISOString(),
        }),
      );

      // 3. Add empty bot placeholder to support real-time streaming
      dispatch(
        messageAdded({
          id: generateId(),
          role: 'bot',
          text: '',
          timestamp: new Date().toISOString(),
        }),
      );

      // 4. Connect to SSE stream via API layer
      await sendMessage(
        userText,
        context,
        sessionId,
        liveAgent,
        msg => {
          // Real-time update into the placeholder bubble
          dispatch(
            messageUpdated({
              text: msg.text,
              richContent: msg.richContent,
            }),
          );
        },
        contextParams,
      );

      // 5. Finalize stream success
      dispatch(sendMessageSucceeded());
    } catch (err) {
      if (err instanceof ChatApiError) {
        dispatch(sendMessageFailed(err.message));
      } else {
        dispatch(sendMessageFailed(CHAT_ERRORS.CONNECTION_LOST));
      }
    }
  };

/**
 * Thunk to trigger a named Dialogflow event (e.g. "WELCOME", "START_OVER").
 * Used to programmatically start or reset a conversation without user input.
 */
export const handleSendEvent =
  (
    event: string,
    context: string,
    sessionId: string,
    contextParams?: Record<string, unknown>,
  ) =>
  async (dispatch: AppDispatch) => {
    try {
      // 1. Set loading and clear old errors
      dispatch(sendMessageStarted());

      // 2. Add empty bot placeholder for the event response
      dispatch(
        messageAdded({
          id: generateId(),
          role: 'bot',
          text: '',
          timestamp: new Date().toISOString(),
        }),
      );

      // 3. Trigger the Dialogflow event via API layer
      await sendEvent(
        event,
        context,
        sessionId,
        msg => {
          dispatch(
            messageUpdated({
              text: msg.text,
              richContent: msg.richContent,
            }),
          );
        },
        contextParams,
      );

      // 4. Finalize stream success
      dispatch(sendMessageSucceeded());
    } catch (err) {
      if (err instanceof ChatApiError) {
        dispatch(sendMessageFailed(err.message));
      } else {
        dispatch(sendMessageFailed(CHAT_ERRORS.CONNECTION_LOST));
      }
    }
  };
