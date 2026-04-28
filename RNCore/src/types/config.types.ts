// types/config.types.ts

/**
 * Theme configuration using CSS custom property names (camelCase)
 * These get converted to --kebab-case CSS variables at runtime
 */
export interface ThemeConfig {
  // Brand colors
  bgNeutralSecondary?: string;
  brandPrimaryColor?: string;
  brandPrimaryColorHover?: string;

  // Header
  headerBg?: string;
  headerText?: string;
  bgNeutral?: string;

  // Messages
  userMessageBg?: string;
  userMessageText?: string;
  botMessageBg?: string;
  botMessageText?: string;

  // Input
  inputBg?: string;
  inputBorder?: string;
  inputText?: string;
  inputPlaceholder?: string;
  inputFocusBorder?: string;

  // Buttons
  buttonBg?: string;
  buttonText?: string;
  buttonHover?: string;

  // Chips
  chipHoverText?: string;
  textNeutralPrimary?: string;
  fgNeutralPrimary?: string;

  // Border radius
  borderRadius?: string;
  borderRadiusSm?: string;
  borderRadiusMd?: string;
  borderRadiusLg?: string;
  borderNeutralSecondary?: string;

  // Raw CSS rules to inject (selectors, properties, media queries)
  customCss?: string;

  // Allow additional custom properties
  [key: string]: string | undefined;
}

/**
 * Configuration for a specific bot/brand instance
 */
export interface BotConfig {
  /** Display name for the bot */
  name: string;
  /** The ID of the theme to use by default */
  defaultThemeId: string;
  /** A subset of themes available to this specific bot */
  themes: Record<string, ThemeConfig>;
  /** Optional start event for the bot */
  startEvent?: string;
  /** Optional logo URL */
  logoUrl?: string;
  /** Optional welcome message */
  welcomeMessage?: string;
  /** Optional placeholder text for input */
  inputPlaceholder?: string;
  /** Optional legal disclaimer text displayed at top of chat */
  disclaimer?: string;
}

/**
 * Context state for configuration
 */
export interface ConfigState {
  config: BotConfig | undefined;
  isLoading: boolean;
  error: string | null;
  currentTheme: ThemeConfig | undefined;
  /** The ID of the currently active theme */
  activeThemeId?: string | undefined;
}
