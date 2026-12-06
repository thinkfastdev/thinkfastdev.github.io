import { site } from '../config/site';
import type { ScreenId } from '../config/types';
import { createStore } from './store';

export type Place = ScreenId | 'main';

const byPath = location.protocol.startsWith('http');
const decode = (part: string) => {
  try {
    return decodeURIComponent(part);
  } catch {
    return '';
  }
};
const parse = (): Place => {
  const id = decode(byPath ? location.pathname.replace(/^.*\/|\.html$/g, '') : location.hash.slice(1));
  return site.menu.find((item) => item.id === id)?.id ?? 'main';
};
const depthOf = () => (history.state as { depth?: number } | null)?.depth ?? 0;

const screen = createStore<Place>(parse());
let from: Place = 'main';
let depth = depthOf();

window.addEventListener('popstate', () => {
  depth = depthOf();
  from = screen.get();
  screen.set(parse());
});

export const useScreen = screen.useValue;
export const cameFrom = () => from;

export const urlOf = (id: Place) =>
  byPath ? (id === 'main' ? './' : id) + location.search : id === 'main' ? location.pathname + location.search : `#${id}`;

export function openScreen(id: Place) {
  if (id === screen.get()) return;
  from = screen.get();
  try {
    history.pushState({ depth: depth + 1 }, '', urlOf(id));
    depth++;
  } catch {}
  screen.set(id);
}

export function goBack() {
  if (screen.get() === 'main') return;
  if (depth > 0) {
    history.back();
    return;
  }
  from = screen.get();
  try {
    history.replaceState({ depth: 0 }, '', urlOf('main'));
  } catch {}
  screen.set('main');
}
