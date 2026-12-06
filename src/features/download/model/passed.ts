import { play } from '@/shared/lib/sfx';
import { createStore } from '@/shared/lib/store';

export const passed = createStore(0);
let timer = 0;

export function notifyDownload() {
  play('mission');
  passed.set(passed.get() + 1);
  window.clearTimeout(timer);
  timer = window.setTimeout(() => passed.set(0), 4500);
}
