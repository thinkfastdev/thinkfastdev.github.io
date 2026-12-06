export type Os = 'android' | 'windows' | 'other';

export function detectOs(): Os {
  const ua = navigator.userAgent;
  if (/Android/i.test(ua)) return 'android';
  if (/Windows/i.test(ua)) return 'windows';
  return 'other';
}

export const isTouchOnly = () => matchMedia('(hover: none)').matches;

export const prefersReducedMotion = () => matchMedia('(prefers-reduced-motion: reduce)').matches;

