/**
 * src/utils/logger.ts
 *
 * - Silences info/warn in production (__DEV__ check).
 * - Enforces structured metadata to avoid raw payload/PII logging.
 * - Centralizes console access to satisfy 'no-console' ESLint rules.
 * - Supports runtime diagnostics for SSE and API failures.
 */

const isDev = __DEV__;

export interface LogMetadata {
  endpoint?: string;
  context?: string;
  status?: number | string;
  reason?: string;
  eventType?: string;
  handoff?: Record<string, unknown>;
  extracted?: Record<string, unknown>;
  error?: unknown;
}

export const logger = {
  /**
   * For general runtime diagnostics. Silenced in production.
   */
  info: (message: string, ...args: unknown[]): void => {
    if (isDev) {
      console.info(`[Chat] ${message}`, ...args);
    }
  },

  /**
   * For non-critical warnings. Silenced in production.
   */
  warn: (message: string, ...args: unknown[]): void => {
    if (isDev) {
      console.warn(`[Chat] ${message}`, ...args);
    }
  },

  /**
   * For critical failures (SSE stream errors, config fetch failures).
   * Always active in production but strictly logs safe metadata only.
   */
  error: (message: string, metadata: LogMetadata): void => {
    console.error(`[Chat-API] ${message}`, {
      endpoint: metadata.endpoint,
      context: metadata.context,
      status: metadata.status,
      reason: metadata.reason,
      eventType: metadata.eventType,
      error:
        metadata.error instanceof Error
          ? metadata.error.message
          : metadata.error,
    });
  },
};
