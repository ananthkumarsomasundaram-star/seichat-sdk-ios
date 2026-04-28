// modes/su-light.ts

import { primitives as p } from '../tokens/primitives';
import type { ModeTokens } from '../tokens/types';

export const suLight: ModeTokens = {
  // Text Colors
  'text-neutral-primary': p['color-neutral-800'],
  'text-neutral-primary-invert': p['color-neutral-50'],
  'text-neutral-secondary': p['color-neutral-500'],
  'text-neutral-tertiary': p['color-neutral-400'],
  'text-white': p['color-neutral-0'],
  'text-brand': p['color-cobalt-500'],
  'text-brand-invert': p['color-cobalt-200'],
  'text-disabled-primary': p['color-neutral-400'],
  'text-disabled-secondary': p['color-neutral-100'],
  'text-info': p['color-blueberry-600'],
  'text-positive': p['color-avocado-600'],
  'text-warning': p['color-pumpkin-800'],
  'text-negative': p['color-cherry-600'],
  'text-destructive-hover': p['color-cherry-900'],

  // Link Colors
  'link-default': p['color-cobalt-500'],
  'link-hover': p['color-cobalt-800'],

  // Foreground Colors
  'fg-neutral-primary': p['color-neutral-800'],
  'fg-neutral-primary-invert': p['color-neutral-50'],
  'fg-neutral-secondary': p['color-neutral-600'],
  'fg-neutral-tertiary': p['color-neutral-400'],
  'fg-neutral-quatenary': p['color-neutral-200'],
  'fg-neutral-white': p['color-neutral-0'],
  'fg-brand-primary': p['color-cobalt-500'],
  'fg-brand-secondary': p['color-cobalt-500'],
  'fg-brand-primary-invert': p['color-cobalt-200'],
  'fg-brand-hover': p['color-cobalt-800'],
  'fg-disabled': p['color-neutral-400'],
  'fg-info': p['color-blueberry-500'],
  'fg-positive': p['color-avocado-600'],
  'fg-warning': p['color-pumpkin-600'],
  'fg-negative': p['color-cherry-600'],
  'fg-destructive-hover': p['color-cherry-900'],

  // Background Colors
  'bg-neutral': p['color-neutral-0'],
  'bg-neutral-secondary': p['color-slate-50'],
  'bg-neutral-tertiary': p['color-neutral-100'],
  'bg-neutral-invert': p['color-slate-800'],
  'bg-neutral-invert-hover': p['color-slate-700'],
  'bg-brand': p['color-cobalt-500'],
  'bg-brand-quatenary': p['color-cobalt-500'],
  'bg-brand-hover': p['color-cobalt-800'],
  'bg-brand-secondary': p['color-cobalt-100'],
  'bg-brand-tertiary': p['color-cobalt-200'],
  'bg-disabled': p['color-neutral-100'],
  'bg-info': p['color-blueberry-50'],
  'bg-positive': p['color-avocado-600'],
  'bg-positive-invert': p['color-avocado-50'],
  'bg-warning': p['color-pumpkin-800'],
  'bg-warning-invert': p['color-pumpkin-50'],
  'bg-negative': p['color-cherry-600'],
  'bg-negative-hover': p['color-cherry-900'],
  'bg-destructive-invert': p['color-cherry-50'],

  // Border Colors
  'border-neutral-primary': p['color-neutral-400'],
  'border-neutral-secondary': p['color-neutral-200'],
  'border-neutral-tertiary': p['color-neutral-100'],
  'border-white': p['color-neutral-0'],
  'border-invert': p['color-navy-500'],
  'border-brand': p['color-cobalt-500'],
  'border-brand-hover': p['color-cobalt-800'],
  'border-disabled': p['color-neutral-100'],
  'border-info': p['color-blueberry-500'],
  'border-positive': p['color-avocado-600'],
  'border-warning': p['color-pumpkin-700'],
  'border-negative': p['color-cherry-600'],
  'border-destructive-hover': p['color-cherry-900'],

  // Focus Colors
  'focus-brand': p['color-cobalt-500'],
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
