import { StyleSheet } from 'react-native';
import { fontSizes } from '../../../theme/typography';
import type { ModeTokens } from '../../../styles/tokens/types';

export const createStyles = (mode: ModeTokens, disabled: boolean) =>
  StyleSheet.create({
    container: {
      flexDirection: 'row',
      flexWrap: 'wrap',
      gap: 8,
    },
    chip: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'center',
      minWidth: 60,
      height: 44,
      paddingHorizontal: 12,
      paddingVertical: 4,
      borderRadius: 24,
      borderWidth: 1,
      borderColor: disabled
        ? mode['border-disabled']
        : mode['border-neutral-primary'],
      backgroundColor: mode['bg-neutral'],
      opacity: disabled ? 0.5 : 1,
    },
    chipText: {
      fontSize: fontSizes.default,
      fontWeight: '500',
      color: disabled
        ? mode['text-disabled-primary']
        : mode['text-neutral-secondary'],
    },
  });
