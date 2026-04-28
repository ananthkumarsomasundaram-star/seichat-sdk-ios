/**
 * String constants for the chat API layer.
 * Centralises error messages, log labels, and endpoint paths.
 */

export const SESSION_ERRORS = {
  CREATE_SESSION_FAILURE: 'Failed to create session',
  DESTROY_SESSION_FAILURE: 'Failed to destroy session',
  SESSION_NOT_FOUND: 'Session not found',
  SESSION_EXPIRED: 'Session has expired',
  SESSION_CONTEXT_NOT_FOUND: 'Session context not found',
  SESSION_CONTEXT_EXPIRED: 'Session context has expired',
  RETRIEVE_SESSIONS_FAILURE: 'Failed to retrieve sessions',
  READ_SESSION_CONTEXT_FAILURE: 'Failed to read session context',
  UPDATE_SESSION_CONTEXT_FAILURE: 'Failed to update session context',
  UNKNOWN_ERROR: 'Unknown error',
} as const;
