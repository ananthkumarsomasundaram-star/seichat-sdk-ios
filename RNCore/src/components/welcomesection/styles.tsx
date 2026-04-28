import { StyleSheet } from 'react-native';
import { heading_regular, normalize } from '../../theme/typography';
import { Layout } from '../../theme/layout';
import { ThemeConfig } from '../../types/config.types';

export const createStyles = (currentTheme: ThemeConfig | undefined) => {
  return StyleSheet.create({
    container: {
      alignItems: 'center',
    },
    logo: {
      width: normalize(57.56),
      height: normalize(64),
      marginBottom: Layout.dimensions.margin_6,
    },
    welcomeText: {
      ...heading_regular,
      textAlign: 'center',
      color: currentTheme?.textNeutralPrimary,
      marginVertical: Layout.dimensions.margin_6,
    },
  });
};
