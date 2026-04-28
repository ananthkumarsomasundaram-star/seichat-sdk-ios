import { View, Text, TouchableOpacity, Linking } from 'react-native';
import { createStyles } from './styles';
import type { DescriptionProps } from './types';
import type { DescriptionItem } from '../../../types/chat.types';

const Description = ({
  content,
  titleStyle = 'bold',
  listStyle = 'unordered',
  mode,
}: DescriptionProps) => {
  const styles = createStyles(mode);

  const renderItem = (item: DescriptionItem, index: number) => {
    // Tappable link items
    if (item.actionLink) {
      return (
        <TouchableOpacity
          key={item.text}
          style={styles.linkRow}
          onPress={() => Linking.openURL(item.actionLink!)}
          accessibilityRole="link"
          accessibilityLabel={item.text}
        >
          <Text style={styles.linkText}>{item.text}</Text>
        </TouchableOpacity>
      );
    }

    // Title + subtitle pair items
    if (item.subtitle !== undefined) {
      return (
        <View key={item.text}>
          <Text style={styles.itemTitle}>{item.text}</Text>
          <Text style={styles.itemSubtitle}>{item.subtitle}</Text>
        </View>
      );
    }

    // Ordered list items (numbered)
    if (listStyle === 'ordered') {
      return (
        <View key={item.text} style={styles.bulletRow}>
          <Text style={styles.bullet}>{`${index + 1}.`}</Text>
          <Text style={styles.bodyText}>{item.text}</Text>
        </View>
      );
    }

    // Unordered list items (bulleted)
    return (
      <View key={item.text} style={styles.bulletRow}>
        <Text style={styles.bullet}>{'•'}</Text>
        <Text style={styles.bodyText}>{item.text}</Text>
      </View>
    );
  };

  return (
    <View style={styles.container}>
      {content.title ? (
        <Text
          style={titleStyle === 'bold' ? styles.titleBold : styles.titleRegular}
        >
          {content.title}
        </Text>
      ) : null}
      {content.items ? (
        content.items.map(renderItem)
      ) : content.text ? (
        <Text style={styles.bodyText}>{content.text}</Text>
      ) : null}
    </View>
  );
};

export default Description;
