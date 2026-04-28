import type { InfoPayload } from '../../../types/chat.types';
import type { ModeTokens } from '../../../styles/tokens/types';

export interface InfoCardProps {
  card: InfoPayload;
  onInteraction?: (text: string) => void;
  disabled?: boolean;
  mode: ModeTokens;
}
