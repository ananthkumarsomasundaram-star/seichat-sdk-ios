import { Text, TouchableOpacity } from 'react-native';
import Styles from './styles';
import { IconButtonProps } from '../../types/components.types';

const IconButton: React.FC<IconButtonProps> = ({
  icon: ButtonIcon,
  accessibilityLabel,
  accessibilityRole = 'button',
  accessibilityHint,
  iconStyle,
  label,
  labelStyle,
  buttonStyle,
  disabled = false,
  onPress,
  iconAccessibility = false,
  isIconImportantForAccessibility = 'no',
}) => {
  const handlePress = () => {
    if (!disabled && onPress) {
      onPress();
    }
  };
  return (
    <TouchableOpacity
      style={[buttonStyle, Styles.buttonStyle]}
      disabled={disabled}
      onPress={handlePress}
      accessibilityRole={accessibilityRole}
      accessibilityHint={accessibilityHint}
      accessibilityLabel={accessibilityLabel}
    >
      <ButtonIcon
        style={[iconStyle, Styles.iconStyle]}
        accessible={iconAccessibility}
        importantForAccessibility={isIconImportantForAccessibility}
      />
      {label && <Text style={[labelStyle, Styles.labelStyle]}>{label}</Text>}
    </TouchableOpacity>
  );
};
export default IconButton;
