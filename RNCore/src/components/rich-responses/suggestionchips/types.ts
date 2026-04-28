import type { SuggestionChipOption } from '../../../types/chat.types';
import type { ModeTokens } from '../../../styles/tokens/types';

export interface SuggestionChipsProps {
  options: SuggestionChipOption[];
  onChipClick?: (text: string) => void;
  disabled?: boolean;
  setIsInputDisabled?: (v: boolean) => void;
  mode: ModeTokens;
}
