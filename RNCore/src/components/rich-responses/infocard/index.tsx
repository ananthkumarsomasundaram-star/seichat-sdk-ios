import { View, Text, Image, TouchableOpacity, Linking } from 'react-native';
import { createStyles } from './styles';
import SvgIcons from '../../../../assets/icons';
import { renderFormattedText } from '../../../utils/text.helpers';
import type { InfoCardProps } from './types';
import type { InfoPayload } from '../../../types/chat.types';

const buildAccessibilityLabel = (card: InfoPayload): string => {
  const parts = [card.title];
  if (card.subtitle) parts.push(card.subtitle);
  if (card.details) parts.push(...card.details);
  return parts.join(', ');
};

const InfoCard = ({
  card,
  onInteraction,
  disabled = false,
  mode,
}: InfoCardProps) => {
  const hasDetails = !!(card.details && card.details.length > 0);
  const styles = createStyles({ mode, disabled, hasDetails });

  const handlePress = () => {
    if (disabled) return;
    if (card.anchor?.href) {
      Linking.openURL(card.anchor.href);
    } else {
      onInteraction?.(card.actionText ?? card.title);
    }
  };

  return (
    <TouchableOpacity
      style={styles.card}
      onPress={handlePress}
      disabled={disabled}
      accessibilityRole="button"
      accessibilityLabel={buildAccessibilityLabel(card)}
    >
      {card.image?.rawUrl ? (
        <View style={styles.imageWrapper}>
          <Image
            source={{ uri: card.image.rawUrl }}
            style={styles.image}
            resizeMode="cover"
            accessibilityLabel={card.title}
          />
        </View>
      ) : null}

      <View style={styles.content}>
        <View style={styles.titleRow}>
          {renderFormattedText(
            card.title,
            card.variant === 'confirmation'
              ? styles.formattedLabel
              : styles.title,
            card.variant === 'confirmation' ? styles.formattedValue : undefined,
          )}
          {hasDetails ? (
            <SvgIcons.Arrow_Right
              width={18}
              height={21}
              fill={
                disabled ? mode['text-disabled-primary'] : mode['link-default']
              }
            />
          ) : null}
        </View>

        {hasDetails ? (
          <>
            <View style={styles.divider} />
            {card.details!.map(detail => (
              <Text key={detail} style={styles.detailText}>
                {detail}
              </Text>
            ))}
          </>
        ) : null}

        {card.subtitle
          ? renderFormattedText(
              card.subtitle,
              styles.subtitle,
              card.variant === 'confirmation'
                ? styles.formattedValue
                : undefined,
            )
          : null}
      </View>
    </TouchableOpacity>
  );
};

export default InfoCard;
