import { Alert, Text, View } from 'react-native';
import { useAppSelector } from '../../store/hooks';
import { selectConfig } from '../../store/configSelectors';
import { createStyles } from './styles';

export const Disclaimer = () => {
  const { currentTheme } = useAppSelector(selectConfig);
  const styles = createStyles(currentTheme);
  const handlePress = () => {
    Alert.alert(
      'important',
      'This is a placeholder for the privacy policy link.',
    );
  };
  return (
    <View style={styles.container}>
      <Text style={styles.disclaimerText}>
        By using this chatbot, you consent to Capella and/or its service
        providers storing a transcript of this chat.
        <Text
          testID="privacy-link"
          accessible={true}
          onPress={handlePress}
          accessibilityLabel="privacy policy"
          accessibilityRole="link"
          accessibilityHint="navigates to privacy policy when clicked"
          style={[styles.policyLink]}
        >
          View our privacy policy
        </Text>
      </Text>
    </View>
  );
};
