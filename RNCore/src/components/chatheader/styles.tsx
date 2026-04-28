import { StyleSheet } from 'react-native';
import { normalize } from '../../theme/typography';
import { Layout } from '../../theme/layout';
import { ThemeConfig } from '../../types/config.types';

export const createStyles = (currentTheme: ThemeConfig | undefined) => {
  return StyleSheet.create({
    container: {
      width: '100%',
      height: normalize(60),
      paddingHorizontal: Layout.dimensions.padding_16,
      paddingVertical: Layout.dimensions.padding_8,
      alignItems: 'center',
      justifyContent: 'space-between',
      flexDirection: 'row',
      backgroundColor: currentTheme?.bgNeutral,
      borderBottomWidth: normalize(2),
      borderBottomColor: '#C41010',
    },
    logo: {
      width: '80%',
      height: normalize(44),
    },
    optionsContainer: {
      width: '20%',
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-evenly',
    },
    options: {
      width: normalize(44),
      height: normalize(44),
      justifyContent: 'center',
      alignItems: 'center',
    },
    optionIcon: {
      width: normalize(24),
      height: normalize(24),
    },
  });
};
