import { View } from 'react-native';
import { ChatHeader } from '../../components/chatheader';
import ChatContainer from '../../components/chatcontainer';
import ChatInput from '../../components/chatinput';
import { Disclaimer } from '../../components/disclaimer';
import { useAppDispatch, useAppSelector } from '../../store/hooks';
import { selectConfig } from '../../store/configSelectors';
import { useEffect, useState } from 'react';
import { fetchConfigTheme } from '../../store/themeConfig.thunk';
import { useResolveActiveTheme } from '../../hooks/useActiveThemeResolve';
import { createStyles } from './styles';

type HomeScreenProps = {
  showChatInput?: boolean;
};
const Chatbot = ({ showChatInput }: HomeScreenProps) => {
  const dispatch = useAppDispatch();

  const {
    config,
    activeThemeId: activeThemeIdFromState,
    currentTheme,
  } = useAppSelector(selectConfig);

  const [userMessage, setUserMessage] = useState<string>('Hello, how are you?');
  const handleSendPress = (message: string) => {
    const trimmedMessage = message ? message : userMessage.trim();
    setUserMessage(trimmedMessage);
  };

  useEffect(() => {
    dispatch(fetchConfigTheme('ellaCX'));
  }, [dispatch]);
  const styles = createStyles(currentTheme);
  useResolveActiveTheme(config, activeThemeIdFromState);

  return (
    <View style={styles.container}>
      <ChatHeader />
      <View style={styles.chatContent}>
        <ChatContainer />
        <ChatInput
          style={!showChatInput ? styles.chatInput : null}
          onPress={handleSendPress}
        />
        <Disclaimer />
      </View>
    </View>
  );
};
export default Chatbot;
