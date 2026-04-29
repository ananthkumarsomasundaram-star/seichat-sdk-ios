import { StyleSheet } from 'react-native';
import { normalize, ui_small_500 } from '../../theme/typography';
import { Layout } from '../../theme/layout';
import { ThemeConfig } from '../../types/config.types';

export const createStyles = (currentTheme: ThemeConfig | undefined) => {
  return StyleSheet.create({
    container: {
      maxHeight: normalize(44),
      paddingVertical: Layout.dimensions.padding_7,
      marginVertical: Layout.dimensions.margin_6,
      justifyContent: 'center',
      marginRight: Layout.dimensions.margin_12,
    },
    chipContainer: {
      flexDirection: 'row',
      height: normalize(30),
      paddingHorizontal: Layout.dimensions.padding_8,
      borderRadius: Layout.dimensions.borderRadius_24,
      alignItems: 'center',
      borderWidth: Layout.dimensions.borderWidth_1,
      justifyContent: 'space-between',
      backgroundColor: currentTheme?.bgNeutral,
      elevation: 3,
      borderColor: currentTheme?.borderNeutralPrimary,
    },
    chipIcon: {
      // Raster chip PNGs are full-color; tintColor makes them disappear or flatten wrong on iOS.
      resizeMode: 'contain',
      width: normalize(14),
      height: normalize(14),
      marginRight: Layout.dimensions.margin_4,
    },
    chipText: {
      color: currentTheme?.textNeutralPrimary,
      ...ui_small_500,
    },
  });
};
