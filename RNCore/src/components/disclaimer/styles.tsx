import { StyleSheet } from 'react-native';
import { Layout } from '../../theme/layout';
import {
  body_extraSmall_regular,
  link_extraSmall_500,
} from '../../theme/typography';
import { ThemeConfig } from '../../types/config.types';

export const createStyles = (currentTheme: ThemeConfig | undefined) => {
  return StyleSheet.create({
    container: {
      textAlign: 'center',
      marginTop: Layout.dimensions.margin_16,
    },
    disclaimerText: {
      textAlign: 'left',
      color: currentTheme?.textNeutralPrimary,
      ...body_extraSmall_regular,
    },
    policyLink: {
      ...link_extraSmall_500,
      color: currentTheme?.linkDefault,
    },
  });
};
