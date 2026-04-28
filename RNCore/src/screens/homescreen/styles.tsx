import { StyleSheet } from 'react-native';
import { Layout } from '../../theme/layout';
import { ThemeConfig } from '../../types/config.types';

export const createStyles = (currentTheme: ThemeConfig | undefined) => {
  return StyleSheet.create({
    container: {
      flex: 1,
    },
    chatContent: {
      flex: 1,
      padding: Layout.dimensions.padding_16,
      backgroundColor: currentTheme?.bgNeutralSecondary,
    },
    chatInput: {
      display: 'none',
    },
  });
};
