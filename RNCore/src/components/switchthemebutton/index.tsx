import React from 'react';
import { View, Switch } from 'react-native';
import { useAppDispatch, useAppSelector } from '../../store/hooks';
import { selectConfig } from '../../store/configSelectors';
import {
  setActiveThemeId,
  setCurrentTheme,
} from '../../store/slices/configSlice';
import { styles } from './styles';
import { fetchConfigTheme } from '../../store/themeConfig.thunk';

export default function ThemeButton() {
  const { activeThemeId, config } = useAppSelector(selectConfig);
  const dispatch = useAppDispatch();
  const handleChange = (changeTheme: boolean) => {
    const newTheme = changeTheme ? 'su-dark' : 'cu-light';
    dispatch(fetchConfigTheme(newTheme === 'cu-light' ? 'ellaCX' : 'irvingCX'));
    dispatch(setActiveThemeId(newTheme));
    dispatch(setCurrentTheme(config?.themes[newTheme]));
  };

  return (
    <View style={styles.container}>
      <Switch
        value={activeThemeId === 'su-dark' ? true : false}
        onValueChange={value => {
          handleChange(value);
        }}
        trackColor={{ false: '#d1d5db', true: '#22c55e' }}
        thumbColor={activeThemeId === 'cu-light' ? '#ffffff' : '#f4f3f4'}
        style={{ transform: [{ scaleX: 1.2 }, { scaleY: 1.2 }] }}
      />
    </View>
  );
}
