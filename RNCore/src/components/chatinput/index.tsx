import { TextInput, View, ViewStyle } from 'react-native';
import Styles from './styles';
import SvgIcons from '../../../assets/icons';
import IconButton from '../iconbutton';
import { useState } from 'react';
const ChatInput = (props: {
  style?: ViewStyle | null;
  onPress?: (message: string) => void;
}) => {
  const [message, setMessage] = useState<string>('');
  const handleSend = () => {
    props.onPress?.(message);
    setMessage('');
  };
  return (
    <View style={[props.style]}>
      <TextInput
        placeholder="Ask anything"
        accessibilityLabel="chat message input box"
        accessibilityHint="entered text will set as user message"
        multiline
        style={Styles.inputBox}
        value={message}
        onChangeText={text => setMessage(text)}
      />
      <IconButton
        onPress={handleSend}
        icon={SvgIcons.Arrow_Up}
        buttonStyle={Styles.sendButton}
        accessibilityLabel="Send Message"
        accessibilityHint="Sends your typed message when clicked"
        accessibilityRole="button"
        iconAccessibility={false}
        isIconImportantForAccessibility="no"
      />
    </View>
  );
};
export default ChatInput;
