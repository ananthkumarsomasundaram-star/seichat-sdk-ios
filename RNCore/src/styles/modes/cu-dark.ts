// modes/cu-dark.ts

import { primitives as p } from '../tokens/primitives';
import type { ModeTokens } from '../tokens/types';

export const cuDark: ModeTokens = {
  // Text Colors
  'text-neutral-primary': p['color-neutral-0'],
  'text-neutral-primary-invert': p['color-neutral-800'],
  'text-neutral-secondary': p['color-neutral-50'],
  'text-neutral-tertiary': p['color-neutral-200'],
  'text-white': p['color-neutral-0'],
  'text-brand': p['color-state-blue-300'],
  'text-brand-invert': p['color-state-blue-800'],
  'text-disabled-primary': p['color-neutral-400'],
  'text-disabled-secondary': p['color-neutral-500'],
  'text-info': p['color-blueberry-300'],
  'text-positive': p['color-avocado-50'],
  'text-warning': p['color-pumpkin-100'],
  'text-negative': p['color-cherry-300'],
  'text-destructive-hover': p['color-cherry-50'],

  // Link Colors
  'link-default': p['color-blueberry-200'],
  'link-hover': p['color-blueberry-50'],

  // Foreground Colors
  'fg-neutral-primary': p['color-neutral-50'],
  'fg-neutral-primary-invert': p['color-neutral-800'],
  'fg-neutral-secondary': p['color-neutral-50'],
  'fg-neutral-tertiary': p['color-neutral-100'],
  'fg-neutral-quatenary': p['color-neutral-400'],
  'fg-neutral-white': p['color-neutral-0'],
  'fg-brand-primary': p['color-state-blue-300'],
  'fg-brand-secondary': p['color-university-red-500'],
  'fg-brand-primary-invert': p['color-state-blue-800'],
  'fg-brand-hover': p['color-state-blue-50'],
  'fg-disabled': p['color-neutral-400'],
  'fg-info': p['color-blueberry-300'],
  'fg-positive': p['color-avocado-300'],
  'fg-warning': p['color-pumpkin-300'],
  'fg-negative': p['color-cherry-300'],
  'fg-destructive-hover': p['color-cherry-50'],

  // Background Colors
  'bg-neutral': p['color-neutral-800'],
  'bg-neutral-secondary': p['color-neutral-700'],
  'bg-neutral-tertiary': p['color-neutral-400'],
  'bg-neutral-invert': p['color-neutral-50'],
  'bg-neutral-invert-hover': p['color-neutral-0'],
  'bg-brand': p['color-state-blue-900'],
  'bg-brand-quatenary': p['color-university-red-600'],
  'bg-brand-hover': p['color-state-blue-800'],
  'bg-brand-secondary': p['color-career-dark-blue-700'],
  'bg-brand-tertiary': p['color-career-dark-blue-600'],
  'bg-disabled': p['color-neutral-600'],
  'bg-info': p['color-blueberry-950'],
  'bg-positive': p['color-avocado-50'],
  'bg-positive-invert': p['color-avocado-950'],
  'bg-warning': p['color-pumpkin-50'],
  'bg-warning-invert': p['color-pumpkin-950'],
  'bg-negative': p['color-cherry-900'],
  'bg-negative-hover': p['color-cherry-600'],
  'bg-destructive-invert': p['color-cherry-950'],

  // Border Colors
  'border-neutral-primary': p['color-neutral-50'],
  'border-neutral-secondary': p['color-neutral-300'],
  'border-neutral-tertiary': p['color-neutral-600'],
  'border-white': p['color-neutral-0'],
  'border-invert': p['color-neutral-0'],
  'border-brand': p['color-state-blue-100'],
  'border-brand-hover': p['color-state-blue-300'],
  'border-disabled': p['color-neutral-800'],
  'border-info': p['color-blueberry-100'],
  'border-positive': p['color-avocado-100'],
  'border-warning': p['color-pumpkin-100'],
  'border-negative': p['color-cherry-300'],
  'border-destructive-hover': p['color-cherry-200'],

  // Focus Colors
  'focus-brand': p['color-state-blue-100'],
  'focus-error': p['color-cherry-200'],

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
  'bg-overlay-55': 'rgba(255, 255, 255, 0.05)',
  'bg-overlay-20': 'rgba(255, 255, 255, 0.05)',
};
