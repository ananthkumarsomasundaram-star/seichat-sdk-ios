import { Dimensions } from 'react-native';

const BASE_WIDTH_PHONE = 375; // Base width for scaling (iPhone 6/7/8) base height 812

const deviceWidth = Dimensions.get('window').width;

const baseWidth = BASE_WIDTH_PHONE;
const scaleWidth = deviceWidth / baseWidth;

export const normalize = (size: string | number): number => {
  const numericSize = typeof size === 'number' ? size : parseFloat(size);
  return Math.round(numericSize * scaleWidth);
};

export const fontSizes = {
  header: normalize(32),
  verySmall: normalize(10),
  small: normalize(12),
  default: normalize(14),
  medium: normalize(16),
  large: normalize(18),
  extraLarge: normalize(20),
  h1: normalize(28),
  h2: normalize(24),
  bodyXXS: normalize(6),
  footnote: normalize(8),
  fontSize_1: normalize(1),
  fontSize_2: normalize(2),
  fontSize_3: normalize(3),
  fontSize_4: normalize(4),
  fontSize_5: normalize(5),
  fontSize_6: normalize(6),
  fontSize_7: normalize(7),
  fontSize_8: normalize(8),
  fontSize_9: normalize(9),
  fontSize_10: normalize(10),
  fontSize_11: normalize(11),
  fontSize_12: normalize(12),
  fontSize_14: normalize(14),
  fontSize_16: normalize(16),
  fontSize_18: normalize(18),
  fontSize_20: normalize(20),
  fontSize_25: normalize(25),
};

export const heading_regular = {
  fontFamily: 'Inter-Regular',
  fontSize: fontSizes.h2,
  lineHeight: normalize(34),
  letterSpacing: 0,
};
export const body_regular = {
  fontFamily: 'Inter-Regular',
  fontSize: fontSizes.medium,
  lineHeight: normalize(26),
  letterSpacing: 0,
};

export const body_semiBold = {
  fontFamily: 'Inter-SemiBold',
  fontSize: fontSizes.medium,
  lineHeight: normalize(26),
  letterSpacing: 0,
};

export const ui_small_500 = {
  fontFamily: 'Inter-Medium',
  fontSize: fontSizes.fontSize_14,
  lineHeight: normalize(22),
  letterSpacing: 0,
};

export const body_extraSmall_regular = {
  fontFamily: 'Inter-Regular',
  fontSize: fontSizes.fontSize_11,
  lineHeight: normalize(16),
  letterSpacing: 0,
};

export const link_extraSmall_500 = {
  fontFamily: 'Inter-Medium',
  // fontWeight: '500',
  fontSize: fontSizes.fontSize_11,
  lineHeight: normalize(16),
  letterSpacing: 0,
};
