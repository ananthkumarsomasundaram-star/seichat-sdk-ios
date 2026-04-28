import { createSlice, type PayloadAction } from '@reduxjs/toolkit';

export interface ChatToggleState {
  isOpen: boolean;
  hasOpenedOnce: boolean;
  pendingEvent: string | null;
}

const initialState: ChatToggleState = {
  isOpen: false,
  hasOpenedOnce: false,
  pendingEvent: null,
};

const chatToggleSlice = createSlice({
  name: 'chatToggle',
  initialState,
  reducers: {
    openChat(state) {
      state.isOpen = true;
    },
    closeChat(state) {
      state.isOpen = false;
    },
    toggleChat(state) {
      state.isOpen = !state.isOpen;
    },
    openWithEvent(state, action: PayloadAction<string>) {
      state.isOpen = true;
      state.pendingEvent = action.payload;
    },
    clearPendingEvent(state) {
      state.pendingEvent = null;
    },
    markAsOpened(state) {
      state.hasOpenedOnce = true;
    },
  },
});

export const {
  openChat,
  closeChat,
  toggleChat,
  openWithEvent,
  clearPendingEvent,
  markAsOpened,
} = chatToggleSlice.actions;
export default chatToggleSlice.reducer;
