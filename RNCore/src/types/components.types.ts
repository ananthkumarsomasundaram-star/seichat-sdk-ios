import {
  AccessibilityRole,
  ImageProps,
  TextStyle,
  ViewStyle,
} from 'react-native';
import { SvgProps } from 'react-native-svg';

export interface IconButtonProps {
  icon: React.FC<SvgProps>;
  accessibilityHint: string;
  accessibilityLabel: string;
  accessibilityRole: AccessibilityRole | undefined;
  iconAccessibility?: boolean;
  isIconImportantForAccessibility:
    | 'no'
    | 'auto'
    | 'yes'
    | 'no-hide-descendants'
    | undefined;
  iconStyle?: ViewStyle;
  label?: string;
  labelStyle?: TextStyle;
  buttonStyle?: ViewStyle;
  disabled?: boolean;
  onPress?: () => void;
}

export interface ChipProps {
  title: string;
  accessibilityRole: AccessibilityRole | undefined;
  accessibilityLabel: string;
  accessibilityHint: string;
  icon?: ImageProps;
  onPress?: () => void;
}
