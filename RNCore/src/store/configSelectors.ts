import type { RootState } from './store';

export const selectConfig = (state: RootState) => state.config;

export const selectIsLoading = (state: RootState) => state.config.isLoading;

export const selectError = (state: RootState) => state.config.error;

export const selectChatClientProps = (state: RootState) => ({
  config: state.config.config,
  isLoading: state.config.isLoading,
  error: state.config.error,
});
export const selectConfigName = (state: RootState) => state.config.config?.name;
