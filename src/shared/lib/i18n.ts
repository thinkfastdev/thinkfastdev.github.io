import { useCallback } from 'react';
import type { Lang, Phrase } from '../config/types';
import { load, save } from './storage';
import { createStore } from './store';

const KEY = 'thinkfast.lang';

function detectInitialLang(): Lang {
  const saved = load(KEY);
  if (saved === 'tr' || saved === 'en') return saved;
  if (typeof navigator !== 'undefined' && navigator.language.toLowerCase().startsWith('tr')) return 'tr';
  return 'en';
}

const lang = createStore<Lang>(detectInitialLang());

export const getLang = lang.get;

export function setLang(next: Lang) {
  save(KEY, next);
  lang.set(next);
}

export function pick(phrase: Phrase, current: Lang): string {
  return typeof phrase === 'string' ? phrase : phrase[current];
}

export function useLang() {
  const current = lang.useValue();
  const t = useCallback((phrase: Phrase) => pick(phrase, current), [current]);
  return { lang: current, t };
}
