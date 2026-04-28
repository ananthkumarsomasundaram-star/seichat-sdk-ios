import { View, Image, Text, TouchableOpacity } from 'react-native';
import { createStyles } from './styles';
import { ChipProps } from '../../types/components.types';
import { useAppSelector } from '../../store/hooks';
import { selectConfig } from '../../store/configSelectors';

const Chip = (props: ChipProps) => {
  const { currentTheme } = useAppSelector(selectConfig);
  const styles = createStyles(currentTheme);
  return (
    <View style={styles.container}>
      <TouchableOpacity
        style={styles.chipContainer}
        accessibilityRole={props.accessibilityRole}
        accessibilityLabel={props.accessibilityLabel}
        accessibilityHint={props.accessibilityHint}
        onPress={() => props.onPress && props.onPress()}
      >
        {props.icon && (
          <Image
            source={props.icon}
            style={styles.chipIcon}
            width={14}
            importantForAccessibility="no"
            accessible={false}
            alt={props.title}
          />
        )}
        <Text style={styles.chipText}>{props.title}</Text>
      </TouchableOpacity>
    </View>
  );
};
export default Chip;
