/**
 * Typed API error class for the chat API layer.
 * Forces callers (thunks) to handle specific failure modes.
 */
export class ChatApiError extends Error {
  public type: 'CONFIG_FETCH' | 'STREAM_FAILURE' | 'LIVE_AGENT_ERROR';

  constructor(
    type: 'CONFIG_FETCH' | 'STREAM_FAILURE' | 'LIVE_AGENT_ERROR',
    message: string,
  ) {
    super(message);
    this.type = type;
    this.name = 'ChatApiError';
    Object.setPrototypeOf(this, ChatApiError.prototype);
  }
}
