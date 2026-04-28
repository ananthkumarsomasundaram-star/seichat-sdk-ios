import { View } from 'react-native';
import { Styles } from './styles';
import WelcomeSection from '../welcomesection';
import { SuggestionChips } from '../suggestionsection';
import { useState } from 'react';
import ChatScreen from '../../screens/chatscreen';
const ChatContainer = () => {
  const [chatActive, setChatActive] = useState<boolean>(false);
  const toggleChatActive = () => {
    setChatActive(!chatActive);
  };

  return (
    <View style={Styles.container}>
      <View style={Styles.content}>
        {!chatActive ? (
          <>
            <WelcomeSection />
            <SuggestionChips onPress={() => toggleChatActive()} />
          </>
        ) : (
          <ChatScreen />
        )}
      </View>
    </View>
  );
};

export default ChatContainer;
