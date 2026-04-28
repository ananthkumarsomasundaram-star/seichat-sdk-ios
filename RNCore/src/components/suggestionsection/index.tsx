import { View } from 'react-native';
import { Styles } from './styles';
import Chip from '../chip';
import { suggestions } from './data';

export const SuggestionChips = (props: { onPress: () => void }) => {
  return (
    <View style={Styles.container}>
      {suggestions?.map(suggestion => (
        <Chip
          key={suggestion.title}
          title={suggestion.title}
          icon={suggestion.icon}
          accessibilityRole="button"
          accessibilityLabel={`suggestion-${suggestion.title}`}
          accessibilityHint={`when clicked new chat will start with ${suggestion.title} context`}
          onPress={() =>
            suggestion.title === 'Course Registration' && props.onPress()
          }
        />
      ))}
    </View>
  );
};
