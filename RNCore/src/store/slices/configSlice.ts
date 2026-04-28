import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
import type {
  BotConfig,
  ConfigState,
  ThemeConfig,
} from '../../types/config.types';
import { fetchConfigTheme } from '../themeConfig.thunk';

const initialConfigState: ConfigState = {
  config: undefined,
  isLoading: false,
  error: null,
  activeThemeId: undefined,
  currentTheme: {},
};

const configSlice = createSlice({
  name: 'config',
  initialState: initialConfigState,
  reducers: {
    setConfig: (state, action: PayloadAction<BotConfig>) => {
      state.config = action.payload;
    },
    setIsLoading: (state, action: PayloadAction<boolean>) => {
      state.isLoading = action.payload;
    },
    setError: (state, action: PayloadAction<string>) => {
      state.error = action.payload;
    },
    setActiveThemeId: (state, action: PayloadAction<string | undefined>) => {
      state.activeThemeId = action.payload;
    },
    setCurrentTheme: (
      state,
      action: PayloadAction<ThemeConfig | undefined>,
    ) => {
      state.currentTheme = action.payload;
    },
  },
  extraReducers: builder => {
    builder
      .addCase(fetchConfigTheme.pending, state => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(fetchConfigTheme.fulfilled, (state, action) => {
        state.isLoading = false;
        state.error = null;
        state.config = action.payload;

        const currentActiveThemeId = state.activeThemeId;
        const availableThemes = action.payload.themes;
        if (currentActiveThemeId && availableThemes[currentActiveThemeId]) {
          // Keep user-selected override when it is still valid
          state.activeThemeId = currentActiveThemeId;
          state.currentTheme = availableThemes[currentActiveThemeId];
        } else {
          // Otherwise fall back to backend default
          state.activeThemeId = action.payload.defaultThemeId;
          state.currentTheme = action.payload.themes[state.activeThemeId];
        }
      })
      .addCase(fetchConfigTheme.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.error.message || 'Failed to fetch config';
      });
  },
});

export default configSlice.reducer;
export const {
  setConfig,
  setIsLoading,
  setError,
  setActiveThemeId,
  setCurrentTheme,
} = configSlice.actions;
