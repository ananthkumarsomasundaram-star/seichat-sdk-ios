import { StyleSheet } from 'react-native';
import { fontSizes } from '../../../theme/typography';
import type { ModeTokens } from '../../../styles/tokens/types';

export type DescriptionTitleStyle = 'bold' | 'regular';
export type DescriptionListStyle = 'unordered' | 'ordered' | 'none';

export const createStyles = (mode: ModeTokens) => {
  const boldText = {
    fontSize: fontSizes.medium,
    fontWeight: '700' as const,
    lineHeight: 26,
    color: mode['text-neutral-primary'],
  };

  const regularText = {
    fontSize: fontSizes.medium,
    fontWeight: '400' as const,
    lineHeight: 26,
    color: mode['text-neutral-primary'],
  };

  return StyleSheet.create({
    container: {
      flexDirection: 'column',
      gap: 12,
    },
    titleBold: boldText,
    titleRegular: regularText,
    bodyText: regularText,
    itemTitle: boldText,
    bulletRow: {
      flexDirection: 'row',
      gap: 6,
    },
    bullet: {
      fontSize: fontSizes.medium,
      lineHeight: 26,
      color: mode['text-neutral-primary'],
    },
    linkRow: {
      flexDirection: 'row',
    },
    linkText: {
      fontSize: fontSizes.medium,
      fontWeight: '400',
      lineHeight: 26,
      color: mode['link-default'],
      textDecorationLine: 'underline',
    },
    itemSubtitle: {
      fontSize: fontSizes.medium,
      fontWeight: '400',
      lineHeight: 26,
      color: mode['text-neutral-secondary'],
    },
  });
};
