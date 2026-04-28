// tokens/primitives.ts

interface ShadowCard {
  shadowColor: string;
  shadowOffset: { width: number; height: number };
  shadowOpacity: number;
  shadowRadius: number;
  elevation: number;
}

export interface Primitives {
  // Color primitives
  'color-durableblack-900': string;
  'color-durableblack-700': string;
  'color-durableblack-400': string;
  'color-neutral-0': string;
  'color-neutral-50': string;
  'color-neutral-100': string;
  'color-neutral-200': string;
  'color-neutral-300': string;
  'color-neutral-400': string;
  'color-neutral-500': string;
  'color-neutral-600': string;
  'color-neutral-700': string;
  'color-neutral-800': string;
  'color-neutral-900': string;
  'color-nimble-gray-50': string;
  'color-nimble-gray-100': string;
  'color-nimble-gray-200': string;
  'color-nimble-gray-300': string;
  'color-nimble-gray-400': string;
  'color-nimble-gray-500': string;
  'color-nimble-gray-600': string;
  'color-candid-blue-50': string;
  'color-candid-blue-100': string;
  'color-candid-blue-200': string;
  'color-candid-blue-300': string;
  'color-candid-blue-400': string;
  'color-candid-blue-500': string;
  'color-candid-blue-600': string;
  'color-candid-blue-700': string;
  'color-candid-blue': string;
  'color-candid-blue-invert': string;
  'color-cyan-blue': string;
  'color-state-blue-50': string;
  'color-state-blue-100': string;
  'color-state-blue-200': string;
  'color-state-blue-300': string;
  'color-state-blue-800': string;
  'color-state-blue-900': string;
  'color-cobalt-50': string;
  'color-cobalt-100': string;
  'color-cobalt-200': string;
  'color-cobalt-300': string;
  'color-cobalt-500': string;
  'color-cobalt-800': string;
  'color-cobalt-900': string;
  'color-blueberry-50': string;
  'color-blueberry-100': string;
  'color-blueberry-200': string;
  'color-blueberry-300': string;
  'color-blueberry-500': string;
  'color-blueberry-600': string;
  'color-blueberry-800': string;
  'color-blueberry-900': string;
  'color-blueberry-950': string;
  'color-avocado-50': string;
  'color-avocado-100': string;
  'color-avocado-300': string;
  'color-avocado-600': string;
  'color-avocado-950': string;
  'color-pumpkin-50': string;
  'color-pumpkin-100': string;
  'color-pumpkin-300': string;
  'color-pumpkin-600': string;
  'color-pumpkin-700': string;
  'color-pumpkin-800': string;
  'color-pumpkin-950': string;
  'color-cherry-50': string;
  'color-cherry-200': string;
  'color-cherry-300': string;
  'color-cherry-600': string;
  'color-cherry-900': string;
  'color-cherry-950': string;
  'color-university-red-500': string;
  'color-university-red-600': string;
  'color-deep-blue': string;
  'color-slate-50': string;
  'color-slate-700': string;
  'color-slate-800': string;
  'color-slate-900': string;
  'color-career-dark-blue-600': string;
  'color-career-dark-blue-700': string;
  'color-navy-500': string;
  'color-kiwi-50': string;
  'color-kiwi-100': string;
  'color-kiwi-800': string;
  'color-kiwi-900': string;
  'color-dragonfruit-100': string;
  'color-dragonfruit-800': string;
  'color-dragonfruit-900': string;
  'color-dragonfruit-50': string;
  'color-grape-50': string;
  'color-grape-100': string;
  'color-grape-800': string;
  'color-grape-900': string;
  'color-cucumber-50': string;
  'color-cucumber-100': string;
  'color-cucumber-800': string;
  'color-cucumber-900': string;
  // Typography
  fontFamily: string;
  fontSizeBase: number;
  fontSizeSm: number;
  fontSizeLg: number;
  fontWeightNormal: number;
  fontWeightMedium: number;
  lineHeightBase: number;
  // Border radius
  borderRadius: number;
  borderRadiusSm: number;
  borderRadiusMd: number;
  borderRadiusLg: number;
  borderRadiusXl: number;
  // Shadows
  shadowCard: ShadowCard;
}

export const primitives: Primitives = {
  // ===== COLOR PRIMITIVES =====

  // Durable Black
  'color-durableblack-900': '#101820',
  'color-durableblack-700': '#4A5157',
  'color-durableblack-400': '#A5A8AB',

  // Neutral
  'color-neutral-0': '#FFFFFF',
  'color-neutral-50': '#FAFBFB',
  'color-neutral-100': '#D4D4D4',
  'color-neutral-200': '#ADADAD',
  'color-neutral-300': '#929292',
  'color-neutral-400': '#696969',
  'color-neutral-500': '#454545',
  'color-neutral-600': '#383838',
  'color-neutral-700': '#262626',
  'color-neutral-800': '#191919',
  'color-neutral-900': '#000000',

  // Nimble Gray
  'color-nimble-gray-50': '#F3F3F2',
  'color-nimble-gray-100': '#E6E6E5',
  'color-nimble-gray-200': '#D9D9D6',
  'color-nimble-gray-300': '#AFB2B7',
  'color-nimble-gray-400': '#868B92',
  'color-nimble-gray-500': '#61656B',
  'color-nimble-gray-600': '#303236',

  // Candid Blue
  'color-candid-blue-50': '#E6F0FE',
  'color-candid-blue-100': '#D0E2FD',
  'color-candid-blue-200': '#CCDCF2',
  'color-candid-blue-300': '#5793EC',
  'color-candid-blue-400': '#024EBE',
  'color-candid-blue-500': '#023E97',
  'color-candid-blue-600': '#012965',
  'color-candid-blue-700': '#001B48',
  'color-candid-blue': '#0F6DA8',
  'color-candid-blue-invert': '#C9E7F9',
  'color-cyan-blue': '#C3E4FA',

  // State Blue
  'color-state-blue-50': '#F4F8F8',
  'color-state-blue-100': '#EAF1F1',
  'color-state-blue-200': '#D4E2E4',
  'color-state-blue-300': '#BFD4D6',
  'color-state-blue-800': '#426A6F',
  'color-state-blue-900': '#254549',

  // Cobalt
  'color-cobalt-50': '#F2F7FD',
  'color-cobalt-100': '#E4EDF7',
  'color-cobalt-200': '#BFD5F0',
  'color-cobalt-300': '#80ABE0',
  'color-cobalt-500': '#0057C2',
  'color-cobalt-800': '#18304E',
  'color-cobalt-900': '#0C1520',

  // Blueberry
  'color-blueberry-50': '#F3F9FF',
  'color-blueberry-100': '#B2DBFF',
  'color-blueberry-200': '#80C4FF',
  'color-blueberry-300': '#339BF5',
  'color-blueberry-500': '#0E67B3',
  'color-blueberry-600': '#0D5B9E',
  'color-blueberry-800': '#094375',
  'color-blueberry-900': '#083761',
  'color-blueberry-950': '#02101C',

  // Avocado
  'color-avocado-50': '#F3FFF7',
  'color-avocado-100': '#B0E8C1',
  'color-avocado-300': '#32BF5D',
  'color-avocado-600': '#0A822F',
  'color-avocado-950': '#0D1C11',

  // Pumpkin
  'color-pumpkin-50': '#FFF7EF',
  'color-pumpkin-100': '#FFBE8C',
  'color-pumpkin-300': '#FF9F54',
  'color-pumpkin-600': '#DE6B12',
  'color-pumpkin-700': '#C96110',
  'color-pumpkin-800': '#B5570E',
  'color-pumpkin-950': '#261103',

  // Cherry
  'color-cherry-50': '#FFF5F5',
  'color-cherry-200': '#FF7878',
  'color-cherry-300': '#FF3B3B',
  'color-cherry-600': '#D91111',
  'color-cherry-900': '#9C0C0C',
  'color-cherry-950': '#210303',

  // University Red
  'color-university-red-500': '#CD3345',
  'color-university-red-600': '#C10016',

  // Deep Blue
  'color-deep-blue': '#05263B',

  // Slate
  'color-slate-50': '#F6F7F7',
  'color-slate-700': '#313539',
  'color-slate-800': '#1B1D1F',
  'color-slate-900': '#0E0E0F',

  // Career Dark Blue
  'color-career-dark-blue-600': '#253746',
  'color-career-dark-blue-700': '#1F2B35',

  // Navy
  'color-navy-500': '#00263E',

  // Kiwi
  'color-kiwi-50': '#EBFFFD',
  'color-kiwi-100': '#A6FFF5',
  'color-kiwi-800': '#003B34',
  'color-kiwi-900': '#001C19',

  // Dragonfruit
  'color-dragonfruit-100': '#FFA3DF',
  'color-dragonfruit-800': '#73074E',
  'color-dragonfruit-900': '#4F0536',
  'color-dragonfruit-50': '#FFF4FB',

  // Grape
  'color-grape-50': '#F9F9FF',
  'color-grape-100': '#ABA6FF',
  'color-grape-800': '#0D085E',
  'color-grape-900': '#0A064A',

  // Cucumber
  'color-cucumber-50': '#F2FCFF',
  'color-cucumber-100': '#B0ECFF',
  'color-cucumber-800': '#004359',
  'color-cucumber-900': '#003345',

  // ===== TYPOGRAPHY =====
  fontFamily: 'DMSans-Regular',
  fontSizeBase: 16,
  fontSizeSm: 14,
  fontSizeLg: 18,
  fontWeightNormal: 400,
  fontWeightMedium: 500,
  lineHeightBase: 1.5,

  // ===== BORDER RADIUS =====
  borderRadius: 0,
  borderRadiusSm: 10,
  borderRadiusMd: 15,
  borderRadiusLg: 20,
  borderRadiusXl: 25,

  // ===== SHADOWS =====
  // elevation is required for Android
  shadowCard: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 12,
    elevation: 4,
  },
};
