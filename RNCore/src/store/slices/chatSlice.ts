import { createSlice } from '@reduxjs/toolkit';
import type { PayloadAction } from '@reduxjs/toolkit';
import { MessageRole } from '../../types/chat.types';
import type { Message, RichContent, ChatState } from '../../types/chat.types';

const initialState: ChatState = {
  messages: [],
  isLoading: false,
  error: null,
};

const chatSlice = createSlice({
  name: 'chat',
  initialState,
  reducers: {
    messageAdded(state, action: PayloadAction<Message>) {
      state.messages.push(action.payload);
    },
    messagesReset(state) {
      state.messages = [];
    },
    messageUpdated(
      state,
      action: PayloadAction<{ text: string; richContent?: RichContent }>,
    ) {
      const lastMessage = state.messages[state.messages.length - 1];
      if (lastMessage && lastMessage.role === MessageRole.BOT) {
        lastMessage.text = action.payload.text;
        if (action.payload.richContent) {
          lastMessage.richContent = action.payload.richContent;
        }
      }
    },
    sendMessageStarted(state) {
      state.isLoading = true;
      state.error = null;
    },
    sendMessageSucceeded(state) {
      state.isLoading = false;
    },
    sendMessageFailed(state, action: PayloadAction<string>) {
      state.isLoading = false;
      state.error = action.payload;
    },
  },
});

export const {
  messageAdded,
  messageUpdated,
  messagesReset,
  sendMessageStarted,
  sendMessageSucceeded,
  sendMessageFailed,
} = chatSlice.actions;

export default chatSlice.reducer;
