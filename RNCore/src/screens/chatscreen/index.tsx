import React, { useState, useRef } from 'react';
import { Text, View, FlatList, KeyboardAvoidingView } from 'react-native';
import { Styles } from './styles';
import {
  courseRegistrationChips,
  INITIAL_BOT_MESSAGE,
} from '../../constants/chatScreenStrings';
import { Message, MessageRole, BotResponse } from '../../types/chat.types';
import { formatTime } from '../../utils/helper';
import Chip from '../../components/chip';
import { sendMessage } from '../../api/chat.api';
import ChatContainer from '../../components/chatcontainer';

const ChatScreen = () => {
  const [chatActive, setChatActive] = useState<boolean>(false);
  const switchChatActive = () => {
    setChatActive(!chatActive);
  };
  const [messages, setMessages] = useState<Message[]>(
    [
      {
        id: '1',
        text: INITIAL_BOT_MESSAGE,
        role: MessageRole.BOT,
        timestamp: new Date().setMinutes(new Date().getMinutes() - 4),
      },
    ].sort((a, b) => b.timestamp - a.timestamp),
  ); // Initial sort newest to oldest

  const flatListRef = useRef(null);

  const handleChipPress = (chipText: string) => {
    const userMessage = {
      id: String(messages.length + 1),
      text: chipText,
      role: MessageRole.USER,
      timestamp: Date.now(),
    };
    setMessages(prevMessages => [userMessage, ...prevMessages]);

    let botResponseText = '';
    switch (chipText) {
      case 'Apply for a new course':
        botResponseText =
          "Understood! We're happy to guide you. Please click here to start your application: [Link]. Do you have any specific course in mind?";
        break;
      case 'Check my registration status':
        botResponseText =
          'Checking your registration status now... Please allow a moment while we retrieve the latest information for you.';
        break;
      case 'Tell me about my courses':
        botResponseText =
          "Of course! To provide the most accurate information, could you please specify which course you're interested in, or provide the course ID?";
        break;
      case 'Go To Main Menu':
        switchChatActive();
        return;
      case 'Connect to DialogFlow':
        botResponseText = 'Connect to DCX';
        handleSendEvent();
        return;
      default:
        botResponseText =
          "I'm not sure how to respond to that. Please choose an bot option.";
    }

    setTimeout(() => {
      const botMessage = {
        id: String(messages.length + 2),
        text: botResponseText,
        role: MessageRole.BOT,
        timestamp: Date.now(),
      };
      setMessages(prevMessages => [botMessage, ...prevMessages]);
    }, 1000);
  };

  const handleSendEvent = async () => {
    try {
      await sendMessage(
        'WELCOME',
        'ella',
        '550e8400-e29b-41d4-a716-446655440000',
        false,
        (msg: BotResponse) => {
          const botMessage = {
            id: String(Date.now()),
            text: msg?.text || '',
            role: MessageRole.BOT,
            timestamp: Date.now(),
          };
          setMessages(prevMessages => [botMessage, ...prevMessages]);
        },
        [],
      );
    } catch (error) {
      console.error('sendEvent failed', error);
    }
  };

  const renderMessage = ({ item }: { item: Message }) => {
    const isMe = item.role === MessageRole.USER;
    const messageStyle = isMe ? Styles.myMessage : Styles.botMessage;
    const messageContainerStyle = isMe
      ? Styles.myMessageContainer
      : Styles.botMessageContainer;

    return (
      <View style={[messageContainerStyle]}>
        <View style={messageStyle}>
          <Text
            style={[
              Styles.messageText,
              isMe ? Styles.myMessageText : Styles.botMessageText,
            ]}
          >
            {item.text}
          </Text>
          <Text
            style={[
              Styles.timestampText,
              isMe ? Styles.myTimestampText : Styles.botTimestampText,
            ]}
          >
            {isMe ? MessageRole.USER : MessageRole.BOT} @
            {formatTime(item.timestamp)}
          </Text>
        </View>
      </View>
    );
  };

  return (
    <KeyboardAvoidingView
      style={Styles.container}
      behavior={'height'}
      keyboardVerticalOffset={0}
    >
      <View>
        {!chatActive ? (
          <>
            <FlatList
              ref={flatListRef}
              data={messages}
              renderItem={renderMessage}
              keyExtractor={item => item.id}
              inverted
              showsVerticalScrollIndicator={false}
            />

            <View style={Styles.chipsContainer}>
              {courseRegistrationChips.map((chip, index) => (
                <Chip
                  key={index}
                  title={chip}
                  onPress={() => handleChipPress(chip)}
                  accessibilityRole="button"
                  accessibilityHint="sends message to bot when clicked"
                  accessibilityLabel={`${chip}-label`}
                />
              ))}
            </View>
          </>
        ) : (
          <ChatContainer />
        )}
      </View>
    </KeyboardAvoidingView>
  );
};

export default ChatScreen;
