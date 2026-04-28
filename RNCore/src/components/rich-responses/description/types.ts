import type { DescriptionTitleStyle, DescriptionListStyle } from './styles';
import type { DescriptionContent } from '../../../types/chat.types';
import type { ModeTokens } from '../../../styles/tokens/types';

export interface DescriptionProps {
  content: DescriptionContent;
  titleStyle?: DescriptionTitleStyle;
  listStyle?: DescriptionListStyle;
  mode: ModeTokens;
}
