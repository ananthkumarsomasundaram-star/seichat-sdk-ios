import { configureStore } from '@reduxjs/toolkit';
import configReducer from './slices/configSlice';
import chatReducer from './slices/chatSlice';
import chatToggleReducer from './slices/chatToggleSlice';
import sessionReducer from '../session/sessionSlice';

export const store = configureStore({
  reducer: {
    config: configReducer,
    chat: chatReducer,
    chatToggle: chatToggleReducer,
    session: sessionReducer,
  },
});

// ---- Core state-management contracts ----
// Inferred global state type
export type RootState = ReturnType<typeof store.getState>;
// Inferred dispatch type
export type AppDispatch = typeof store.dispatch;
