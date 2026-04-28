import { useEffect } from 'react';
import { View, Text, TouchableOpacity, Linking } from 'react-native';
import { createStyles } from './styles';
import type { SuggestionChipsProps } from './types';
import type { SuggestionChipOption } from '../../../types/chat.types';

const SuggestionChips = ({
  options,
  onChipClick,
  disabled = false,
  setIsInputDisabled,
  mode,
}: SuggestionChipsProps) => {
  const styles = createStyles(mode, disabled);

  useEffect(() => {
    const hasBlocking = options.some(opt => opt.mode === 'blocking');
    if (hasBlocking) {
      setIsInputDisabled?.(true);
    } else {
      setIsInputDisabled?.(false);
    }

    return () => {
      setIsInputDisabled?.(false);
    };
  }, [options, setIsInputDisabled]);

  const handlePress = (option: SuggestionChipOption) => {
    if (disabled) return;
    setIsInputDisabled?.(false);
    if (option.anchor?.href) {
      Linking.openURL(option.anchor.href);
    } else {
      onChipClick?.(option.actionText ?? option.text);
    }
  };

  return (
    <View style={styles.container}>
      {options.map(option => (
        <TouchableOpacity
          key={option.text}
          style={styles.chip}
          onPress={() => handlePress(option)}
          disabled={disabled}
          accessibilityRole="button"
          accessibilityLabel={option.text}
        >
          <Text style={styles.chipText}>{option.text}</Text>
        </TouchableOpacity>
      ))}
    </View>
  );
};

export default SuggestionChips;
