import { useMemo } from 'react';
import type { BotConfig } from '../types/config.types';

export function useResolveActiveTheme(
  config: BotConfig | undefined,
  activeThemeIdFromState: string | undefined,
) {
  const activeThemeId = activeThemeIdFromState || config?.defaultThemeId;

  const activeTheme = useMemo(() => {
    if (!config || !activeThemeId) return null;

    const theme = config.themes[activeThemeId];
    if (!theme) {
      return Object.values(config.themes)[0] ?? null;
    }

    return theme;
  }, [config, activeThemeId]);

  return activeTheme;
}
