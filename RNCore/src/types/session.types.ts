// =============================================================================
// Session Types - Session management type definitions
// =============================================================================

/**
 * Represents the context data tied to a specific session
 * This includes any state that needs to persist across chat conversations
 */
export interface SessionContext {
  /** Custom metadata associated with the session */
  metadata?: Record<string, unknown>;
  /** User preferences or settings for this session */
  preferences?: Record<string, unknown>;
  /** Any additional context-specific data */
  [key: string]: unknown;
}

/**
 * Complete session object with lifecycle and context management
 */
export interface Session {
  /** Unique identifier for the session (UUID) */
  id: string;
  /** Timestamp when the session was created (ISO 8601) */
  createdAt: string;
  /** Timestamp when the session will expire (ISO 8601) */
  expiresAt: string;
  /** Context data tied to this session */
  context: SessionContext;
  /** Whether the session is currently active */
  isActive: boolean;
}

/**
 * Session state in Redux store
 */
export interface SessionState {
  /** Currently active session, null if no session exists */
  currentSession: Session | null;
  /** Session timeout duration in milliseconds (default: 30 minutes) */
  sessionTimeoutMs: number;
  /** Whether session data is being loaded from storage */
  isLoading: boolean;
  /** Error message if session operations fail */
  error: string | null;
  /** Map of session IDs to sessions (for managing multiple sessions) */
  sessionHistory: Record<string, Session>;
}

/**
 * Configuration for session creation
 */
export interface SessionConfig {
  /** Timeout duration in milliseconds (default: 30 * 60 * 1000) */
  timeoutMs?: number;
  /** Initial context data for the session */
  initialContext?: SessionContext;
}

/**
 * Result of session operations
 */
export interface SessionOperationResult {
  success: boolean;
  session?: Session;
  sessions?: Session[];
  error?: string;
}
