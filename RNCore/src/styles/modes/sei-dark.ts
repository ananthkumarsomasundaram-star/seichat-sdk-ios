// modes/sei-dark.ts

import { primitives as p } from '../tokens/primitives';
import type { ModeTokens } from '../tokens/types';

export const seiDark: ModeTokens = {
  // Text Colors
  'text-neutral-primary': p['color-neutral-0'],
  'text-neutral-primary-invert': p['color-durableblack-900'],
  'text-neutral-secondary': p['color-nimble-gray-50'],
  'text-neutral-tertiary': p['color-nimble-gray-200'],
  'text-white': p['color-neutral-0'],
  'text-brand': p['color-candid-blue-300'],
  'text-brand-invert': p['color-durableblack-900'],
  'text-disabled-primary': p['color-nimble-gray-400'],
  'text-disabled-secondary': p['color-nimble-gray-500'],
  'text-info': p['color-blueberry-300'],
  'text-positive': p['color-avocado-50'],
  'text-warning': p['color-pumpkin-100'],
  'text-negative': p['color-cherry-300'],
  'text-destructive-hover': p['color-cherry-50'],

  // Link Colors
  'link-default': p['color-candid-blue-300'],
  'link-hover': p['color-candid-blue-200'],

  // Foreground Colors
  'fg-neutral-primary': p['color-nimble-gray-50'],
  'fg-neutral-primary-invert': p['color-durableblack-900'],
  'fg-neutral-secondary': p['color-nimble-gray-50'],
  'fg-neutral-tertiary': p['color-nimble-gray-100'],
  'fg-neutral-quatenary': p['color-nimble-gray-400'],
  'fg-neutral-white': p['color-neutral-0'],
  'fg-brand-primary': p['color-durableblack-900'],
  'fg-brand-secondary': p['color-candid-blue-300'],
  'fg-brand-primary-invert': p['color-candid-blue-400'],
  'fg-brand-hover': p['color-candid-blue-200'],
  'fg-disabled': p['color-nimble-gray-400'],
  'fg-info': p['color-blueberry-300'],
  'fg-positive': p['color-avocado-300'],
  'fg-warning': p['color-pumpkin-300'],
  'fg-negative': p['color-cherry-300'],
  'fg-destructive-hover': p['color-cherry-50'],

  // Background Colors
  'bg-neutral': p['color-durableblack-900'],
  'bg-neutral-secondary': p['color-nimble-gray-600'],
  'bg-neutral-tertiary': p['color-durableblack-700'],
  'bg-neutral-invert': p['color-nimble-gray-50'],
  'bg-neutral-invert-hover': p['color-neutral-0'],
  'bg-brand': p['color-candid-blue-500'],
  'bg-brand-quatenary': p['color-candid-blue-500'],
  'bg-brand-hover': p['color-candid-blue-400'],
  'bg-brand-secondary': p['color-candid-blue-700'],
  'bg-brand-tertiary': p['color-candid-blue-600'],
  'bg-disabled': p['color-nimble-gray-600'],
  'bg-info': p['color-blueberry-950'],
  'bg-positive': p['color-avocado-50'],
  'bg-positive-invert': p['color-avocado-950'],
  'bg-warning': p['color-pumpkin-50'],
  'bg-warning-invert': p['color-pumpkin-950'],
  'bg-negative': p['color-cherry-900'],
  'bg-negative-hover': p['color-cherry-600'],
  'bg-destructive-invert': p['color-cherry-950'],

  // Border Colors
  'border-neutral-primary': p['color-nimble-gray-50'],
  'border-neutral-secondary': p['color-nimble-gray-500'],
  'border-neutral-tertiary': p['color-nimble-gray-600'],
  'border-white': p['color-neutral-0'],
  'border-invert': p['color-neutral-0'],
  'border-brand': p['color-candid-blue-300'],
  'border-brand-hover': p['color-candid-blue-200'],
  'border-disabled': p['color-nimble-gray-600'],
  'border-info': p['color-blueberry-100'],
  'border-positive': p['color-avocado-100'],
  'border-warning': p['color-pumpkin-100'],
  'border-negative': p['color-cherry-300'],
  'border-destructive-hover': p['color-cherry-200'],

  // Focus Colors
  'focus-brand': p['color-candid-blue-300'],
  'focus-error': p['color-cherry-600'],

  // Theme Colors
  'kiwi-fg': p['color-kiwi-100'],
  'kiwi-bg': p['color-kiwi-900'],
  'kiwi-border': p['color-kiwi-800'],
  'dragonfruit-fg': p['color-dragonfruit-100'],
  'dragonfruit-bg': p['color-dragonfruit-900'],
  'dragonfruit-border': p['color-dragonfruit-800'],
  'grape-fg': p['color-grape-100'],
  'grape-bg': p['color-grape-900'],
  'grape-border': p['color-grape-800'],
  'cucumber-fg': p['color-cucumber-100'],
  'cucumber-bg': p['color-cucumber-900'],
  'cucumber-border': p['color-cucumber-800'],
  'blueberry-fg': p['color-blueberry-100'],
  'blueberry-bg': p['color-blueberry-900'],
  'blueberry-border': p['color-blueberry-800'],

  'bg-no-opacity': 'rgba(0, 0, 0, 0.001)',
  'bg-overlay-55': 'rgba(255, 255, 255, 0.55)',
  'bg-overlay-20': 'rgba(255, 255, 255, 0.2)',
};
