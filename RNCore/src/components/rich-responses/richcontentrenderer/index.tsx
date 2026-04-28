import { logger } from '../../../utils/logger';
import RichContentErrorBoundary from '../richcontenterrorboundary';
import InfoCard from '../infocard';
import SuggestionChips from '../suggestionchips';
import Description from '../description';
import { RICH_CONTENT_TYPES } from '../../../types/chat.types';
import type { RichContent } from '../../../types/chat.types';
import type { ModeTokens } from '../../../styles/tokens/types';

interface Props {
  content: RichContent;
  onInteraction?: (text: string) => void;
  disabled?: boolean;
  setIsInputDisabled?: (v: boolean) => void;
  mode: ModeTokens;
}

const RichContentRenderer = ({
  content,
  onInteraction,
  disabled,
  setIsInputDisabled,
  mode,
}: Props) => {
  const inner = (() => {
    switch (content.type) {
      case RICH_CONTENT_TYPES.INFO:
        if (!content.title) return null;
        return (
          <InfoCard
            card={content}
            onInteraction={onInteraction}
            disabled={disabled}
            mode={mode}
          />
        );

      case RICH_CONTENT_TYPES.CHIPS:
        if (!content.options?.length) return null;
        return (
          <SuggestionChips
            options={content.options}
            onChipClick={onInteraction}
            disabled={disabled}
            setIsInputDisabled={setIsInputDisabled}
            mode={mode}
          />
        );

      case RICH_CONTENT_TYPES.DESCRIPTION:
        if (!content.description) return null;
        return <Description content={content.description} mode={mode} />;

      default:
        logger.warn('Unsupported rich content type', {
          type: (content as RichContent).type,
        });
        return null;
    }
  })();

  if (!inner) return null;

  return (
    <RichContentErrorBoundary mode={mode}>{inner}</RichContentErrorBoundary>
  );
};

export default RichContentRenderer;
