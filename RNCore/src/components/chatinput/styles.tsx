import { StyleSheet } from 'react-native';
import { Layout } from '../../theme/layout';
import { body_regular } from '../../theme/typography';

const Styles = StyleSheet.create({
  container: {
    width: '100%',
    borderWidth: Layout.dimensions.borderWidth_1,
    borderRadius: Layout.dimensions.borderRadius_12,
    borderColor: 'ADADAD',
    padding: Layout.dimensions.padding_16,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    display: 'none',
  },
  inputBox: {
    ...body_regular,
    width: '84%',
  },
  sendButton: {
    backgroundColor: '#D4D4D4',
    borderWidth: Layout.dimensions.borderWidth_1,
    borderRadius: Layout.dimensions.borderRadius_4,
    borderColor: '#D4D4D4',
  },
});
export default Styles;
