// modes/sei-light.ts

import { primitives as p } from '../tokens/primitives';
import type { ModeTokens } from '../tokens/types';

export const seiLight: ModeTokens = {
  // Text Colors
  'text-neutral-primary': p['color-durableblack-900'],
  'text-neutral-primary-invert': p['color-neutral-50'],
  'text-neutral-secondary': p['color-nimble-gray-600'],
  'text-neutral-tertiary': p['color-durableblack-700'],
  'text-white': p['color-neutral-0'],
  'text-brand': p['color-candid-blue-400'],
  'text-brand-invert': p['color-candid-blue-50'],
  'text-disabled-primary': p['color-nimble-gray-300'],
  'text-disabled-secondary': p['color-nimble-gray-100'],
  'text-info': p['color-blueberry-600'],
  'text-positive': p['color-avocado-600'],
  'text-warning': p['color-pumpkin-800'],
  'text-negative': p['color-cherry-600'],
  'text-destructive-hover': p['color-cherry-900'],

  // Link Colors
  'link-default': p['color-candid-blue-400'],
  'link-hover': p['color-durableblack-900'],

  // Foreground Colors
  'fg-neutral-primary': p['color-durableblack-900'],
  'fg-neutral-primary-invert': p['color-nimble-gray-50'],
  'fg-neutral-secondary': p['color-nimble-gray-600'],
  'fg-neutral-tertiary': p['color-durableblack-700'],
  'fg-neutral-quatenary': p['color-durableblack-400'],
  'fg-neutral-white': p['color-neutral-0'],
  'fg-brand-primary': p['color-candid-blue-400'],
  'fg-brand-secondary': p['color-candid-blue-400'],
  'fg-brand-primary-invert': p['color-candid-blue-50'],
  'fg-brand-hover': p['color-durableblack-900'],
  'fg-disabled': p['color-nimble-gray-300'],
  'fg-info': p['color-blueberry-500'],
  'fg-positive': p['color-avocado-600'],
  'fg-warning': p['color-pumpkin-600'],
  'fg-negative': p['color-cherry-600'],
  'fg-destructive-hover': p['color-cherry-900'],

  // Background Colors
  'bg-neutral': p['color-neutral-0'],
  'bg-neutral-secondary': p['color-nimble-gray-50'],
  'bg-neutral-tertiary': p['color-nimble-gray-100'],
  'bg-neutral-invert': p['color-nimble-gray-600'],
  'bg-neutral-invert-hover': p['color-durableblack-900'],
  'bg-brand': p['color-candid-blue-400'],
  'bg-brand-quatenary': p['color-candid-blue-400'],
  'bg-brand-hover': p['color-candid-blue-600'],
  'bg-brand-secondary': p['color-candid-blue-50'],
  'bg-brand-tertiary': p['color-candid-blue-100'],
  'bg-disabled': p['color-nimble-gray-100'],
  'bg-info': p['color-blueberry-50'],
  'bg-positive': p['color-avocado-600'],
  'bg-positive-invert': p['color-avocado-50'],
  'bg-warning': p['color-pumpkin-800'],
  'bg-warning-invert': p['color-pumpkin-50'],
  'bg-negative': p['color-cherry-600'],
  'bg-negative-hover': p['color-cherry-900'],
  'bg-destructive-invert': p['color-cherry-50'],

  // Border Colors
  'border-neutral-primary': p['color-nimble-gray-300'],
  'border-neutral-secondary': p['color-nimble-gray-200'],
  'border-neutral-tertiary': p['color-nimble-gray-100'],
  'border-white': p['color-neutral-0'],
  'border-invert': p['color-durableblack-900'],
  'border-brand': p['color-candid-blue-400'],
  'border-brand-hover': p['color-durableblack-900'],
  'border-disabled': p['color-nimble-gray-100'],
  'border-info': p['color-blueberry-500'],
  'border-positive': p['color-avocado-600'],
  'border-warning': p['color-pumpkin-700'],
  'border-negative': p['color-cherry-600'],
  'border-destructive-hover': p['color-cherry-900'],

  // Focus Colors
  'focus-brand': p['color-candid-blue-400'],
  'focus-error': p['color-cherry-600'],

  // Theme Colors
  'kiwi-fg': p['color-kiwi-900'],
  'kiwi-bg': p['color-kiwi-50'],
  'kiwi-border': p['color-kiwi-100'],
  'dragonfruit-fg': p['color-dragonfruit-900'],
  'dragonfruit-bg': p['color-dragonfruit-50'],
  'dragonfruit-border': p['color-dragonfruit-100'],
  'grape-fg': p['color-grape-900'],
  'grape-bg': p['color-grape-50'],
  'grape-border': p['color-grape-100'],
  'cucumber-fg': p['color-cucumber-900'],
  'cucumber-bg': p['color-cucumber-50'],
  'cucumber-border': p['color-cucumber-100'],
  'blueberry-fg': p['color-blueberry-900'],
  'blueberry-bg': p['color-blueberry-50'],
  'blueberry-border': p['color-blueberry-100'],

  'bg-no-opacity': 'rgba(255, 255, 255, 0.001)',
  'bg-overlay-55': 'rgba(0, 0, 0, 0.55)',
  'bg-overlay-20': 'rgba(0, 0, 0, 0.2)',
};
