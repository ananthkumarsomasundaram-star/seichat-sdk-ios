import { v4 as uuidv4 } from 'uuid';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { SESSION_ERRORS } from './session.constants';
import type {
  Session,
  SessionContext,
  SessionConfig,
  SessionOperationResult,
} from '../types/session.types';

/**
 * Session Service provides session management operations independent of UI components
 * Handles creation, destruction, storage persistence, timeout, and context management
 */
class SessionService {
  private static readonly STORAGE_KEY_PREFIX = '@session_';
  private static readonly SESSIONS_INDEX_KEY = '@sessions_index';
  private static readonly DEFAULT_TIMEOUT_MS = 30 * 60 * 1000; // 30 minutes

  private activeTimeouts: Map<string, ReturnType<typeof setTimeout>> =
    new Map();

  /**
   * Generate a deterministic/unique session ID
   * Uses UUID v4 for cryptographically secure random generation
   */
  private generateSessionId(): string {
    return `session_${uuidv4()}`;
  }

  /**
   * Create a new session with optional initial context
   * Persists the session to AsyncStorage
   */
  async createSession(config?: SessionConfig): Promise<SessionOperationResult> {
    try {
      const sessionId = this.generateSessionId();
      const now = new Date();
      const timeoutMs = config?.timeoutMs ?? SessionService.DEFAULT_TIMEOUT_MS;
      const expiresAt = new Date(now.getTime() + timeoutMs);

      const session: Session = {
        id: sessionId,
        createdAt: now.toISOString(),
        expiresAt: expiresAt.toISOString(),
        context: config?.initialContext ?? {},
        isActive: true,
      };

      // Persist to AsyncStorage
      await AsyncStorage.setItem(
        `${SessionService.STORAGE_KEY_PREFIX}${sessionId}`,
        JSON.stringify(session),
      );

      // Update sessions index
      await this.addToSessionsIndex(sessionId);

      // Set up automatic timeout cleanup
      this.setupSessionTimeout(sessionId, timeoutMs);

      return { success: true, session };
    } catch (error) {
      const errorMsg =
        error instanceof Error
          ? error.message
          : SESSION_ERRORS.CREATE_SESSION_FAILURE;
      return { success: false, error: errorMsg };
    }
  }

  /**
   * Destroy/end a session and clean up associated data
   */
  async destroySession(sessionId: string): Promise<SessionOperationResult> {
    try {
      // Clear timeout if exists
      this.clearSessionTimeout(sessionId);

      // Remove from AsyncStorage
      await AsyncStorage.removeItem(
        `${SessionService.STORAGE_KEY_PREFIX}${sessionId}`,
      );

      // Remove from sessions index
      await this.removeFromSessionsIndex(sessionId);

      return { success: true };
    } catch (error) {
      const errorMsg =
        error instanceof Error
          ? error.message
          : SESSION_ERRORS.DESTROY_SESSION_FAILURE;
      return { success: false, error: errorMsg };
    }
  }

  /**
   * Retrieve a session by ID from storage
   */
  async getSession(sessionId: string): Promise<SessionOperationResult> {
    try {
      const sessionData = await AsyncStorage.getItem(
        `${SessionService.STORAGE_KEY_PREFIX}${sessionId}`,
      );

      if (!sessionData) {
        return { success: false, error: SESSION_ERRORS.SESSION_NOT_FOUND };
      }

      const session = JSON.parse(sessionData) as Session;

      // Check if session has expired
      if (this.isSessionExpired(session)) {
        await this.destroySession(sessionId);
        return { success: false, error: SESSION_ERRORS.SESSION_EXPIRED };
      }

      return { success: true, session };
    } catch (error) {
      const errorMsg =
        error instanceof Error
          ? error.message
          : SESSION_ERRORS.RETRIEVE_SESSIONS_FAILURE;
      return { success: false, error: errorMsg };
    }
  }

  /**
   * Check if a session has expired
   */
  private isSessionExpired(session: Session): boolean {
    const expiresAt = new Date(session.expiresAt);
    return Date.now() > expiresAt.getTime();
  }

  /**
   * Read session context data
   */
  async readSessionContext(sessionId: string): Promise<SessionOperationResult> {
    try {
      const result = await this.getSession(sessionId);
      if (!result.success || !result.session) {
        return result;
      }

      return { success: true, session: { ...result.session } };
    } catch (error) {
      const errorMsg =
        error instanceof Error
          ? error.message
          : SESSION_ERRORS.READ_SESSION_CONTEXT_FAILURE;
      return { success: false, error: errorMsg };
    }
  }

  /**
   * Update session context data
   */
  async updateSessionContext(
    sessionId: string,
    contextUpdates: Partial<SessionContext>,
  ): Promise<SessionOperationResult> {
    try {
      const result = await this.getSession(sessionId);
      if (!result.success || !result.session) {
        return result;
      }

      const session = result.session;
      session.context = {
        ...session.context,
        ...contextUpdates,
      };

      // Persist updated session
      await AsyncStorage.setItem(
        `${SessionService.STORAGE_KEY_PREFIX}${sessionId}`,
        JSON.stringify(session),
      );

      return { success: true, session };
    } catch (error) {
      const errorMsg =
        error instanceof Error
          ? error.message
          : 'Failed to update session context';
      return { success: false, error: errorMsg };
    }
  }

  /**
   * Restore session context from storage
   */
  async restoreSessionContext(
    sessionId: string,
  ): Promise<SessionOperationResult> {
    try {
      const sessionData = await AsyncStorage.getItem(
        `${SessionService.STORAGE_KEY_PREFIX}${sessionId}`,
      );

      if (!sessionData) {
        return {
          success: false,
          error: SESSION_ERRORS.SESSION_CONTEXT_NOT_FOUND,
        };
      }

      const session = JSON.parse(sessionData) as Session;

      if (this.isSessionExpired(session)) {
        await this.destroySession(sessionId);
        return {
          success: false,
          error: SESSION_ERRORS.SESSION_CONTEXT_EXPIRED,
        };
      }

      return { success: true, session };
    } catch (error) {
      const errorMsg =
        error instanceof Error
          ? error.message
          : 'Failed to restore session context';
      return { success: false, error: errorMsg };
    }
  }

  /**
   * Clear expired sessions from storage
   */
  async clearExpiredSessions(): Promise<SessionOperationResult> {
    try {
      const indexData = await AsyncStorage.getItem(
        SessionService.SESSIONS_INDEX_KEY,
      );
      if (!indexData) {
        return { success: true };
      }

      const sessionIds = JSON.parse(indexData) as string[];

      for (const sessionId of sessionIds) {
        const result = await this.getSession(sessionId);
        if (!result.success) {
          // Session is expired or doesn't exist, it's already cleaned up
        }
      }

      return { success: true };
    } catch (error) {
      const errorMsg =
        error instanceof Error
          ? error.message
          : 'Failed to clear expired sessions';
      return { success: false, error: errorMsg };
    }
  }

  /**
   * Get all active sessions from storage
   */
  async getAllSessions(): Promise<SessionOperationResult> {
    try {
      const indexData = await AsyncStorage.getItem(
        SessionService.SESSIONS_INDEX_KEY,
      );
      if (!indexData) {
        return { success: true, sessions: [] };
      }

      const sessionIds = JSON.parse(indexData) as string[];
      const sessions: Session[] = [];

      for (const sessionId of sessionIds) {
        const result = await this.getSession(sessionId);
        if (result.success && result.session) {
          sessions.push(result.session);
        }
      }
      return { success: true, sessions };
    } catch (error) {
      const errorMsg =
        error instanceof Error ? error.message : 'Failed to retrieve sessions';
      return { success: false, error: errorMsg };
    }
  }

  /**
   * Set up automatic timeout for session expiration and cleanup
   */
  private setupSessionTimeout(sessionId: string, timeoutMs: number): void {
    // Clear any existing timeout
    this.clearSessionTimeout(sessionId);

    const timeout = setTimeout(async () => {
      await this.destroySession(sessionId);
    }, timeoutMs);

    this.activeTimeouts.set(sessionId, timeout);
  }

  /**
   * Clear timeout for a session
   */
  private clearSessionTimeout(sessionId: string): void {
    const timeout = this.activeTimeouts.get(sessionId);
    if (timeout) {
      clearTimeout(timeout);
      this.activeTimeouts.delete(sessionId);
    }
  }

  /**
   * Add session ID to the sessions index
   */
  private async addToSessionsIndex(sessionId: string): Promise<void> {
    const indexData = await AsyncStorage.getItem(
      SessionService.SESSIONS_INDEX_KEY,
    );
    const sessionIds = indexData ? (JSON.parse(indexData) as string[]) : [];

    if (!sessionIds.includes(sessionId)) {
      sessionIds.push(sessionId);
      await AsyncStorage.setItem(
        SessionService.SESSIONS_INDEX_KEY,
        JSON.stringify(sessionIds),
      );
    }
  }

  /**
   * Remove session ID from the sessions index
   */
  private async removeFromSessionsIndex(sessionId: string): Promise<void> {
    const indexData = await AsyncStorage.getItem(
      SessionService.SESSIONS_INDEX_KEY,
    );
    if (!indexData) return;

    const sessionIds = (JSON.parse(indexData) as string[]).filter(
      id => id !== sessionId,
    );
    await AsyncStorage.setItem(
      SessionService.SESSIONS_INDEX_KEY,
      JSON.stringify(sessionIds),
    );
  }

  /**
   * Clean up all active timeouts (useful for app cleanup)
   */
  dispose(): void {
    for (const timeout of this.activeTimeouts.values()) {
      clearTimeout(timeout);
    }
    this.activeTimeouts.clear();
  }
}

// Export singleton instance
export const sessionService = new SessionService();
