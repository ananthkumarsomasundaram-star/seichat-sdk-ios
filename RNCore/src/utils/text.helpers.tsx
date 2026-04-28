import React from 'react';
import { Text, type StyleProp, type TextStyle } from 'react-native';

export const renderFormattedText = (
  rawText: string,
  baseStyle: StyleProp<TextStyle>,
  boldStyle: StyleProp<TextStyle>,
) => {
  if (!rawText.includes('\n')) {
    return <Text style={baseStyle}>{rawText}</Text>;
  }
  const [label, value] = rawText.split('\n');
  return (
    <Text style={baseStyle}>
      {label}
      {'\n'}
      <Text style={boldStyle}>{value}</Text>
    </Text>
  );
};
