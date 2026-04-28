export function formatTime(timestamp: string | number) {
  return new Date(timestamp).toLocaleTimeString([], {
    hour: '2-digit',
    minute: '2-digit',
  });
}

// context/themeUtils.ts
export const toCssVar = (key: string) =>
  '--' + key.replace(/([A-Z])/g, '-$1').toLowerCase();
