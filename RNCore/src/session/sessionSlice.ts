// =============================================================================
// Session Slice - Redux state management for sessions
// =============================================================================

import {
  createSlice,
  createAsyncThunk,
  type PayloadAction,
} from '@reduxjs/toolkit';
import type {
  Session,
  SessionState,
  SessionContext,
  SessionConfig,
} from '../types/session.types';
import { sessionService } from '../session/sessionService';
import { SESSION_ERRORS } from './session.constants';

// Define initial state
const initialState: SessionState = {
  currentSession: null,
  sessionTimeoutMs: 30 * 60 * 1000, // 30 minutes
  isLoading: false,
  error: null,
  sessionHistory: {},
};

// ============================================================================
// Async Thunks for session operations
// ============================================================================

/**
 * Async thunk for creating a new session
 */
export const createSessionAsync = createAsyncThunk(
  'session/createSession',
  async (config: SessionConfig | undefined, { rejectWithValue }) => {
    try {
      const result = await sessionService.createSession(config);
      if (!result.success) {
        return rejectWithValue(result.error);
      }
      return result.session;
    } catch (error) {
      return rejectWithValue(
        error instanceof Error ? error.message : SESSION_ERRORS.UNKNOWN_ERROR,
      );
    }
  },
);

/**
 * Async thunk for destroying a session
 */
export const destroySessionAsync = createAsyncThunk(
  'session/destroySession',
  async (sessionId: string, { rejectWithValue }) => {
    try {
      const result = await sessionService.destroySession(sessionId);
      if (!result.success) {
        return rejectWithValue(result.error);
      }
      return sessionId;
    } catch (error) {
      return rejectWithValue(
        error instanceof Error ? error.message : SESSION_ERRORS.UNKNOWN_ERROR,
      );
    }
  },
);

/**
 * Async thunk for retrieving a session
 */
export const getSessionAsync = createAsyncThunk(
  'session/getSession',
  async (sessionId: string, { rejectWithValue }) => {
    try {
      const result = await sessionService.getSession(sessionId);
      if (!result.success) {
        return rejectWithValue(result.error);
      }
      return result.session;
    } catch (error) {
      return rejectWithValue(
        error instanceof Error ? error.message : SESSION_ERRORS.UNKNOWN_ERROR,
      );
    }
  },
);

/**
 * Async thunk for updating session context
 */
export const updateSessionContextAsync = createAsyncThunk(
  'session/updateSessionContext',
  async (
    {
      sessionId,
      context,
    }: { sessionId: string; context: Partial<SessionContext> },
    { rejectWithValue },
  ) => {
    try {
      const result = await sessionService.updateSessionContext(
        sessionId,
        context,
      );
      if (!result.success) {
        return rejectWithValue(result.error);
      }
      return result.session;
    } catch (error) {
      return rejectWithValue(
        error instanceof Error ? error.message : SESSION_ERRORS.UNKNOWN_ERROR,
      );
    }
  },
);

/**
 * Async thunk for restoring session context
 */
export const restoreSessionContextAsync = createAsyncThunk(
  'session/restoreSessionContext',
  async (sessionId: string, { rejectWithValue }) => {
    try {
      const result = await sessionService.restoreSessionContext(sessionId);
      if (!result.success) {
        return rejectWithValue(result.error);
      }
      return result.session;
    } catch (error) {
      return rejectWithValue(
        error instanceof Error ? error.message : SESSION_ERRORS.UNKNOWN_ERROR,
      );
    }
  },
);

/**
 * Async thunk for clearing expired sessions
 */
export const clearExpiredSessionsAsync = createAsyncThunk(
  'session/clearExpiredSessions',
  async (_, { rejectWithValue }) => {
    try {
      const result = await sessionService.clearExpiredSessions();
      if (!result.success) {
        return rejectWithValue(result.error);
      }
      return true;
    } catch (error) {
      return rejectWithValue(
        error instanceof Error ? error.message : SESSION_ERRORS.UNKNOWN_ERROR,
      );
    }
  },
);

// ============================================================================
// Session Slice
// ============================================================================

const sessionSlice = createSlice({
  name: 'session',
  initialState,
  reducers: {
    /**
     * Synchronously set the current session
     */
    setCurrentSession(state, action: PayloadAction<Session>) {
      state.currentSession = action.payload;
      state.error = null;
    },

    /**
     * Synchronously clear the current session
     */
    clearCurrentSession(state) {
      state.currentSession = null;
      state.error = null;
    },

    /**
     * Synchronously update session context
     */
    updateCurrentSessionContext(
      state,
      action: PayloadAction<Partial<SessionContext>>,
    ) {
      if (state.currentSession) {
        state.currentSession.context = {
          ...state.currentSession.context,
          ...action.payload,
        };
        state.error = null;
      }
    },

    /**
     * Synchronously set session timeout duration
     */
    setSessionTimeout(state, action: PayloadAction<number>) {
      state.sessionTimeoutMs = action.payload;
    },

    /**
     * Synchronously clear any error messages
     */
    clearError(state) {
      state.error = null;
    },
  },
  extraReducers: builder => {
    // Create session handlers
    builder
      .addCase(createSessionAsync.pending, state => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(createSessionAsync.fulfilled, (state, action) => {
        state.isLoading = false;
        if (action.payload) {
          state.currentSession = action.payload;
        }
        state.error = null;
      })
      .addCase(createSessionAsync.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload as string;
      });

    // Destroy session handlers
    builder
      .addCase(destroySessionAsync.pending, state => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(destroySessionAsync.fulfilled, (state, action) => {
        state.isLoading = false;
        if (state.currentSession?.id === action.payload) {
          state.currentSession = null;
        }
        state.error = null;
      })
      .addCase(destroySessionAsync.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload as string;
      });

    // Get session handlers
    builder
      .addCase(getSessionAsync.pending, state => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(getSessionAsync.fulfilled, (state, action) => {
        state.isLoading = false;
        if (action.payload) {
          state.currentSession = action.payload;
        }
        state.error = null;
      })
      .addCase(getSessionAsync.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload as string;
      });

    // Update session context handlers
    builder
      .addCase(updateSessionContextAsync.pending, state => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(updateSessionContextAsync.fulfilled, (state, action) => {
        state.isLoading = false;
        if (action.payload) {
          state.currentSession = action.payload;
        }
        state.error = null;
      })
      .addCase(updateSessionContextAsync.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload as string;
      });

    // Restore session context handlers
    builder
      .addCase(restoreSessionContextAsync.pending, state => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(restoreSessionContextAsync.fulfilled, (state, action) => {
        state.isLoading = false;
        if (action.payload) {
          state.currentSession = action.payload;
        }
        state.error = null;
      })
      .addCase(restoreSessionContextAsync.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload as string;
      });

    // Clear expired sessions handlers
    builder
      .addCase(clearExpiredSessionsAsync.pending, state => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(clearExpiredSessionsAsync.fulfilled, state => {
        state.isLoading = false;
        state.error = null;
      })
      .addCase(clearExpiredSessionsAsync.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload as string;
      });
  },
});

// Export actions
export const {
  setCurrentSession,
  clearCurrentSession,
  updateCurrentSessionContext,
  setSessionTimeout,
  clearError,
} = sessionSlice.actions;

// Export reducer as default
export default sessionSlice.reducer;
