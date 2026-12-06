import { useEffect, useRef, type RefObject } from 'react';
import type { SoundName } from '../config/types';
import { play } from './sfx';

const ITEM = '.mi';
let quiet = false;
let tappedAt = -1e9;

export const menuItems = (root: ParentNode) =>
  [...root.querySelectorAll<HTMLElement>(ITEM)].filter((el) => el.getClientRects().length > 0);

export function select(el: HTMLElement | null | undefined, how: 'key' | 'pointer' | 'silent') {
  if (!el || el === document.activeElement) return;
  quiet = how === 'silent';
  el.focus({ preventScroll: how !== 'key' });
  quiet = false;
}

type Step = number | 'home' | 'end';
type Options = { onBack?: () => void; first?: (root: HTMLElement) => HTMLElement | null };

export function useMenu(ref: RefObject<HTMLElement | null>, options: Options = {}) {
  const latest = useRef(options);
  latest.current = options;

  useEffect(() => {
    const root = ref.current;
    if (!root) return;
    select(latest.current.first?.(root) ?? menuItems(root)[0], 'silent');

    const step = (by: Step) => {
      const list = menuItems(root);
      if (!list.length) return;
      const at = list.indexOf(document.activeElement as HTMLElement);
      const to =
        by === 'home' ? 0 : by === 'end' ? list.length - 1 : at < 0 ? (by > 0 ? 0 : list.length - 1) : (at + by + list.length) % list.length;
      const next = list[to];
      const box = next.getBoundingClientRect();
      if (typeof by === 'number' && at >= 0 && ((by > 0 && box.top > innerHeight) || (by < 0 && box.bottom < 0))) {
        window.scrollBy(0, Math.sign(by) * innerHeight * 0.4);
        return;
      }
      select(next, 'key');
    };

    const onKey = (e: KeyboardEvent) => {
      if (e.defaultPrevented || e.altKey || e.ctrlKey || e.metaKey || document.querySelector('dialog[open]')) return;
      const target = e.target as HTMLElement;
      const moves: Record<string, Step> = { ArrowDown: 1, ArrowUp: -1, Home: 'home', End: 'end' };
      if (target.closest?.('[data-axis="x"]')) Object.assign(moves, { ArrowRight: 1, ArrowLeft: -1 });
      const by = moves[e.key];
      if (by !== undefined) {
        e.preventDefault();
        step(by);
      } else if ((e.key === 'Escape' || e.key === 'Backspace') && latest.current.onBack) {
        e.preventDefault();
        play('back');
        latest.current.onBack();
      }
    };
    const onOver = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return;
      const el = (e.target as Element).closest?.<HTMLElement>(ITEM);
      if (el && root.contains(el)) select(el, 'pointer');
    };
    const onDown = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') tappedAt = performance.now();
    };
    const onFocus = (e: FocusEvent) => {
      const el = e.target as HTMLElement;
      if (!quiet && el.matches(ITEM) && performance.now() - tappedAt > 800) play('highlight');
    };
    const onClick = (e: MouseEvent) => {
      const el = (e.target as Element).closest?.<HTMLElement>(ITEM);
      if (!el || !root.contains(el)) return;
      const sound = el.getAttribute('aria-disabled') === 'true' ? 'error' : (el.dataset.sound ?? 'select');
      if (sound !== 'none') play(sound as SoundName);
    };

    window.addEventListener('keydown', onKey);
    root.addEventListener('pointerover', onOver);
    root.addEventListener('pointerdown', onDown);
    root.addEventListener('focusin', onFocus);
    root.addEventListener('click', onClick);
    return () => {
      window.removeEventListener('keydown', onKey);
      root.removeEventListener('pointerover', onOver);
      root.removeEventListener('pointerdown', onDown);
      root.removeEventListener('focusin', onFocus);
      root.removeEventListener('click', onClick);
    };
  }, [ref]);
}
