import { View } from 'react-native';
import { createStyles } from './styles';
import SvgImage from '../../../assets/icons/index';
import ThemeButton from '../switchthemebutton';
import { useSelector } from 'react-redux';
import { selectConfig } from '../../store/configSelectors';
export const ChatHeader = () => {
  const { currentTheme, activeThemeId } = useSelector(selectConfig);
  const styles = createStyles(currentTheme);
  return (
    <View style={styles.container}>
      {activeThemeId === 'cu-light' ? (
        <SvgImage.Campella_Logo_Name
          accessible={false}
          importantForAccessibility="no"
          accessibilityHint="University Logo with Name"
          accessibilityLabel="Capella University"
        />
      ) : (
        <SvgImage.Stayer_Logo
          accessible={false}
          importantForAccessibility="no"
          accessibilityHint="University Logo with Name"
          accessibilityLabel="Strayer University"
        />
      )}
      <View style={styles.optionsContainer}>
        {/* <IconButton
          icon={SvgIcons.Close}
          accessibilityLabel="Close Chat"
          accessibilityHint="Closes the chat window when clicked"
          accessibilityRole="button"
          iconAccessibility={false}
          isIconImportantForAccessibility="no"
        />
      </View> */}
        <ThemeButton />
      </View>
    </View>
  );
};
