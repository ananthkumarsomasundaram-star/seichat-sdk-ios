import { Text, View } from 'react-native';
import { createStyles } from './styles';
import SvgIcons from '../../../assets/icons';
import { useSelector } from 'react-redux';
import { selectConfig } from '../../store/configSelectors';

const WelcomeSection = () => {
  const { activeThemeId, currentTheme } = useSelector(selectConfig);
  const styles = createStyles(currentTheme);
  return (
    <View style={styles.container}>
      {activeThemeId === 'cu-light' ? (
        <SvgIcons.Campella_Logo
          style={styles.logo}
          accessible={false}
          importantForAccessibility="no"
        />
      ) : (
        <SvgIcons.Stayer_Logo
          style={styles.logo}
          accessible={false}
          importantForAccessibility="no"
        />
      )}

      <Text style={styles.welcomeText}>
        Hi Erin.
        {'\n'}
        What can I help with today?
      </Text>
    </View>
  );
};
export default WelcomeSection;
