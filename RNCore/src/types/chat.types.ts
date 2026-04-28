// Chat type definitions

import { ThemeConfig } from './config.types';

export type ChatMode = 'bot' | 'liveAgent';

export const MessageRole = {
  USER: 'user',
  BOT: 'bot',
  AGENT: 'agent',
} as const;

export interface Message {
  id: string;
  role: 'user' | 'bot' | 'agent';
  text: string;
  /** When the message was created */
  timestamp: string | number;
  /** Optional rich content attached to bot messages */
  richContent?: RichContent;
  /** Name of the agent (for agent messages) */
  agentName?: string;
}

export type MessageInput = Omit<Message, 'id' | 'timestamp'>;

// -- Rich content payloads (discriminated union; switch on `type` to narrow) --

export interface InfoPayload {
  type: 'info';
  title: string;
  subtitle?: string;
  variant?: 'default' | 'confirmation';
  /** Sent to Dialogflow on tap; falls back to `title` */
  actionText?: string;
  /** Presence drives the interactive layout (linked title + arrow + divider) */
  details?: string[];
  image?: { rawUrl: string };
  anchor?: { href: string; target?: '_blank' | '_self' };
}

export interface ChipsPayload {
  type: 'chips';
  options?: SuggestionChipOption[];
}

export interface DescriptionPayload {
  type: 'description';
  description?: DescriptionContent;
}

export interface CarouselPayload {
  type: 'carousel';
  cards: CarouselCard[];
}

export interface AccordionPayload {
  type: 'accordion';
  items: AccordionItem[];
}

export interface ImagePayload {
  type: 'image';
  image: ImageContent;
}

export interface VideoPayload {
  type: 'video';
  video: VideoContent;
}

export type RichContent =
  | InfoPayload
  | ChipsPayload
  | DescriptionPayload
  | CarouselPayload
  | AccordionPayload
  | ImagePayload
  | VideoPayload;

export type RichContentType = RichContent['type'];

export const RICH_CONTENT_TYPES = {
  INFO: 'info',
  CHIPS: 'chips',
  DESCRIPTION: 'description',
  CAROUSEL: 'carousel',
  ACCORDION: 'accordion',
  IMAGE: 'image',
  VIDEO: 'video',
} as const;

export interface ImageContent {
  src: string;
  alt?: string;
  caption?: string;
}

export interface VideoContent {
  src: string;
  caption?: string;
  poster?: string;
}

export interface SuggestionChipOption {
  text: string;
  /** Sent to Dialogflow on tap; falls back to `text` */
  actionText?: string;
  /** 'blocking' disables the text input until a chip is tapped */
  mode?: 'blocking' | string;
  image?: { rawUrl: string };
  anchor?: { href: string; target?: '_blank' | '_self' };
}

export interface DescriptionItem {
  text: string;
  subtitle?: string;
  /** Deep-link: tel:, mailto:, or https:// */
  actionLink?: string;
}

export interface DescriptionContent {
  title?: string;
  text?: string;
  items?: DescriptionItem[];
}

export interface CarouselCard {
  title: string;
  subtitle?: string;
  text: string;
  imageUrl?: string;
  buttonText?: string;
  buttonUrl?: string;
}

export interface AccordionItem {
  title: string;
  content: string;
  defaultOpen?: boolean;
}

// -- Streaming / SSE --

export interface StreamEvent {
  type: string;
  messages?: string[];
  done?: boolean;
  error?: string;
  richContent?: RichContent;
}

export interface SendMessageRequest {
  userText: string;
  sessionId?: string;
}

export interface BotResponse {
  text: string;
  richContent?: RichContent;
}

// -- Chat state --

export interface ChatState {
  messages: Message[];
  isLoading: boolean;
  error: string | null;
}

export type ChatAction =
  | { type: 'ADD_MESSAGE'; payload: Message }
  | { type: 'SET_LOADING'; payload: boolean }
  | { type: 'SET_ERROR'; payload: string | null }
  | { type: 'CLEAR_MESSAGES' };

export type RichContentInteractionHandler = (
  text: string,
  metadata?: { url?: string; value?: string },
) => void;

// -- API contracts --

export interface ChatConfig {
  name: string;
  startEvent?: string;
  defaultThemeId: string;
  themes: Record<string, ThemeConfig>;
  currentTheme: ThemeConfig;
  disclaimer?: string;
  liveAgentOnly?: boolean;
}

export interface LiveAgentHandoffMetadata {
  reason?: string;
  department?: string;
  priority?: string;
  [key: string]: unknown;
}

export interface LiveAgentResponse {
  agentName: string;
  text: string;
  timestamp: string;
}
