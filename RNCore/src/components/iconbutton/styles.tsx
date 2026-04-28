import { StyleSheet } from 'react-native';
import { Layout } from '../../theme/layout';
import { normalize } from '../../theme/typography';

const Styles = StyleSheet.create({
  buttonStyle: {
    paddingVertical: Layout.dimensions.padding_10,
    paddingHorizontal: Layout.dimensions.padding_13,
    justifyContent: 'center',
    alignItems: 'center',
    width: normalize(44),
    height: normalize(44),
  },
  iconStyle: {
    width: normalize(18),
    height: normalize(24),
  },
  labelStyle: {},
});

export default Styles;
