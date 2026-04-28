// =============================================================================
// Session Hooks - Custom hooks for session management in components
// =============================================================================

import { useCallback } from 'react';
import { useDispatch } from 'react-redux';
import { useAppSelector } from '../store/hooks';
import type { AppDispatch } from '../store/store';
import type {
  SessionConfig,
  SessionContext,
  Session,
} from '../types/session.types';
import {
  createSessionAsync,
  destroySessionAsync,
  getSessionAsync,
  updateSessionContextAsync,
  restoreSessionContextAsync,
  clearExpiredSessionsAsync,
  setCurrentSession,
  clearCurrentSession,
  updateCurrentSessionContext,
  setSessionTimeout,
  clearError,
} from './sessionSlice';

/**
 * Hook for accessing session state from Redux store
 */
export const useSessionState = () => {
  return useAppSelector(state => state.session);
};

/**
 * Hook for accessing the current active session
 */
export const useCurrentSession = () => {
  return useAppSelector(state => state.session.currentSession);
};

/**
 * Hook for accessing session loading state
 */
export const useSessionLoading = () => {
  return useAppSelector(state => state.session.isLoading);
};

/**
 * Hook for accessing session error messages
 */
export const useSessionError = () => {
  return useAppSelector(state => state.session.error);
};

/**
 * Hook for creating a new session
 */
export const useCreateSession = () => {
  const dispatch = useDispatch<AppDispatch>();

  return useCallback(
    async (config?: SessionConfig) => {
      const result = await dispatch(createSessionAsync(config));
      return result.payload;
    },
    [dispatch],
  );
};

/**
 * Hook for destroying a session
 */
export const useDestroySession = () => {
  const dispatch = useDispatch<AppDispatch>();

  return useCallback(
    async (sessionId: string) => {
      await dispatch(destroySessionAsync(sessionId));
    },
    [dispatch],
  );
};

/**
 * Hook for retrieving a session by ID
 */
export const useGetSession = () => {
  const dispatch = useDispatch<AppDispatch>();

  return useCallback(
    async (sessionId: string) => {
      const result = await dispatch(getSessionAsync(sessionId));
      return result.payload;
    },
    [dispatch],
  );
};

/**
 * Hook for updating session context
 */
export const useUpdateSessionContext = () => {
  const dispatch = useDispatch<AppDispatch>();

  return useCallback(
    async (sessionId: string, context: Partial<SessionContext>) => {
      const result = await dispatch(
        updateSessionContextAsync({ sessionId, context }),
      );
      return result.payload;
    },
    [dispatch],
  );
};

/**
 * Hook for restoring session context
 */
export const useRestoreSessionContext = () => {
  const dispatch = useDispatch<AppDispatch>();

  return useCallback(
    async (sessionId: string) => {
      const result = await dispatch(restoreSessionContextAsync(sessionId));
      return result.payload;
    },
    [dispatch],
  );
};

/**
 * Hook for clearing expired sessions
 */
export const useClearExpiredSessions = () => {
  const dispatch = useDispatch<AppDispatch>();

  return useCallback(async () => {
    await dispatch(clearExpiredSessionsAsync());
  }, [dispatch]);
};

/**
 * Hook for synchronously setting the current session
 */
export const useSetCurrentSession = () => {
  const dispatch = useDispatch();

  return useCallback(
    (session: Session) => {
      dispatch(setCurrentSession(session));
    },
    [dispatch],
  );
};

/**
 * Hook for synchronously clearing the current session
 */
export const useClearCurrentSession = () => {
  const dispatch = useDispatch();

  return useCallback(() => {
    dispatch(clearCurrentSession());
  }, [dispatch]);
};

/**
 * Hook for synchronously updating session context
 */
export const useSyncUpdateSessionContext = () => {
  const dispatch = useDispatch();

  return useCallback(
    (context: Partial<SessionContext>) => {
      dispatch(updateCurrentSessionContext(context));
    },
    [dispatch],
  );
};

/**
 * Hook for setting session timeout
 */
export const useSetSessionTimeout = () => {
  const dispatch = useDispatch();

  return useCallback(
    (timeoutMs: number) => {
      dispatch(setSessionTimeout(timeoutMs));
    },
    [dispatch],
  );
};

/**
 * Hook for clearing session errors
 */
export const useClearSessionError = () => {
  const dispatch = useDispatch();

  return useCallback(() => {
    dispatch(clearError());
  }, [dispatch]);
};
