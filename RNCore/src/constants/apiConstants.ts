/**
 * String constants for the chat API layer.
 * Centralises error messages, log labels, and endpoint paths.
 */

export const CHAT_ENDPOINTS = {
  MESSAGE_STREAM: '/message/stream',
} as const;

export const CHAT_ERRORS = {
  SSE_PARSE_FAILURE: 'Failed to parse message stream',
  CONFIG_FETCH_HTTP: 'Unable to load config',
  CONFIG_FETCH_INVALID: 'Invalid config: missing required proxy fields',
  CONFIG_FETCH_NETWORK: 'Network failure while loading configuration',
  STREAM_CONNECTION_FAILED: 'Failed to establish connection to chat service',
  CONNECTION_LOST: 'Connection lost. Please check your network and retry.',
} as const;

export const CHAT_LOG_LABELS = {
  SSE_PARSE_FAILURE: 'SSE Parse Failure',
  CONFIG_FETCH_FAILED: 'Config fetch failed',
  STREAM_REQUEST_FAILED: 'Stream request failed',
} as const;

export const CHAT_LOG_REASONS = {
  MALFORMED_JSON: 'Malformed JSON',
} as const;
