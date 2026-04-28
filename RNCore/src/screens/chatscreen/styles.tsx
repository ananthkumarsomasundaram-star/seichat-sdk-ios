import { StyleSheet } from 'react-native';
import { body_extraSmall_regular, body_regular } from '../../theme/typography';
import { Layout } from '../../theme/layout';

export const Styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  messageList: {
    paddingHorizontal: Layout.dimensions.padding_10,
    paddingVertical: Layout.dimensions.padding_10,
  },
  myMessageContainer: {
    alignSelf: 'flex-end',
    maxWidth: '80%',
    marginVertical: Layout.dimensions.margin_8,
  },
  botMessageContainer: {
    alignSelf: 'flex-start',
    maxWidth: '80%',
    marginVertical: Layout.dimensions.margin_8,
  },

  myMessage: {
    backgroundColor: '#007AFF', // Blue for me
    padding: Layout.dimensions.padding_10,
    borderRadius: Layout.dimensions.borderRadius_15,
    borderBottomRightRadius: Layout.dimensions.borderRadius_2,
  },
  botMessage: {
    backgroundColor: '#e5e5ea', // Light grey for bots
    padding: Layout.dimensions.padding_10,
    borderRadius: Layout.dimensions.borderRadius_15,
    borderBottomLeftRadius: Layout.dimensions.borderRadius_2,
  },

  messageText: {
    ...body_regular,
  },
  myMessageText: {
    color: 'white',
  },
  botMessageText: {
    color: 'black',
  },
  timestampText: {
    ...body_extraSmall_regular,
    color: '#888',
    marginTop: Layout.dimensions.margin_5,
    alignSelf: 'flex-end',
  },
  myTimestampText: {
    color: 'white',
  },
  botTimestampText: {
    color: 'black',
  },
  chipsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    padding: Layout.dimensions.padding_10,
    justifyContent: 'center',
  },
  eventButton: {
    alignSelf: 'center',
    backgroundColor: '#007AFF',
    paddingVertical: Layout.dimensions.padding_12,
    paddingHorizontal: Layout.dimensions.padding_20,
    borderRadius: Layout.dimensions.borderRadius_15,
    marginBottom: Layout.dimensions.margin_10,
  },
  eventButtonText: {
    color: 'white',
    textAlign: 'center',
    ...body_regular,
  },
});
