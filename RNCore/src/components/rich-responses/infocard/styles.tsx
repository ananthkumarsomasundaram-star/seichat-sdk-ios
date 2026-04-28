import { StyleSheet } from 'react-native';
import { fontSizes } from '../../../theme/typography';
import type { ModeTokens } from '../../../styles/tokens/types';

interface StyleOptions {
  mode: ModeTokens;
  disabled: boolean;
  hasDetails: boolean;
}

export const createStyles = (options: StyleOptions) => {
  const { mode, disabled, hasDetails } = options;

  return StyleSheet.create({
    card: {
      borderTopLeftRadius: 16,
      borderTopRightRadius: 16,
      borderBottomRightRadius: 16,
      borderBottomLeftRadius: 16,
      borderWidth: 1,
      borderColor: disabled
        ? mode['border-disabled']
        : mode['border-neutral-secondary'],
      backgroundColor: mode['bg-neutral'],
      overflow: 'hidden',
    },
    imageWrapper: {
      width: '100%',
    },
    image: {
      width: '100%',
      height: 140,
    },
    content: {
      padding: 12,
      gap: 8,
    },
    titleRow: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
    },
    title: {
      fontSize: fontSizes.medium,
      fontWeight: hasDetails ? '500' : '600',
      lineHeight: 26,
      flex: 1,
      color: disabled
        ? mode['text-disabled-primary']
        : hasDetails
        ? mode['link-default']
        : mode['text-neutral-primary'],
    },
    arrowIcon: {
      flexShrink: 0,
    },
    divider: {
      height: 1,
      backgroundColor: mode['border-neutral-secondary'],
    },
    detailText: {
      fontSize: fontSizes.medium,
      fontWeight: '400',
      lineHeight: 26,
      color: disabled
        ? mode['text-disabled-secondary']
        : mode['text-neutral-secondary'],
    },
    subtitle: {
      fontSize: fontSizes.medium,
      fontWeight: '400',
      lineHeight: 26,
      color: disabled
        ? mode['text-disabled-secondary']
        : mode['text-neutral-secondary'],
    },
    formattedLabel: {
      fontSize: fontSizes.medium,
      fontWeight: '400',
      lineHeight: 26,
      color: disabled
        ? mode['text-disabled-secondary']
        : mode['text-neutral-secondary'],
    },
    formattedValue: {
      fontWeight: '700',
      color: disabled
        ? mode['text-disabled-primary']
        : mode['text-neutral-primary'],
    },
  });
};
