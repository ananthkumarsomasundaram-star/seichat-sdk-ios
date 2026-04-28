import { createAsyncThunk } from '@reduxjs/toolkit';
import { fetchConfig } from '../api/chat.api';

export const fetchConfigTheme = createAsyncThunk(
  'themeConfig/fetch',
  async (context: string) => {
    const res = await fetchConfig(context);
    return res;
  },
);
