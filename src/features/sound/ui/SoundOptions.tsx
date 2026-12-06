import type { KeyboardEvent, MouseEvent } from 'react';
import { site } from '@/shared/config';
import { useLang } from '@/shared/lib/i18n';
import { play, setEnabled, setVolume, useSound } from '@/shared/lib/sfx';
import './SoundOptions.css';

const BARS = 16;

export function SoundOption() {
  const { t } = useLang();
  const { enabled } = useSound();
  const flip = () => {
    setEnabled(!enabled);
    if (!enabled) play('select');
  };
  const onKeyDown = (e: KeyboardEvent) => {
    if (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight') return;
    e.preventDefault();
    flip();
  };
  return (
    <button
      type="button"
      className="mi mi--row"
      data-help="change"
      data-sound="none"
      aria-pressed={enabled}
      onClick={flip}
      onKeyDown={onKeyDown}
    >
      <span className="mi__label">{t(site.settings.sound)}</span>
      <span className="mi__value">{t(enabled ? site.settings.on : site.settings.off)}</span>
    </button>
  );
}

export function VolumeOption() {
  const { t } = useLang();
  const { volume } = useSound();
  const level = Math.round(volume * BARS);
  const set = (next: number) => {
    const bars = Math.min(BARS, Math.max(0, next));
    if (bars === level) return;
    setVolume(bars / BARS);
    play('noise');
  };
  const onKeyDown = (e: KeyboardEvent) => {
    const by = { ArrowLeft: -1, ArrowRight: 1, PageDown: -4, PageUp: 4 }[e.key];
    if (by === undefined) return;
    e.preventDefault();
    set(level + by);
  };
  const onClick = (e: MouseEvent<HTMLElement>) => {
    const bars = e.currentTarget.querySelector('.bars')?.getBoundingClientRect();
    if (!bars) return;
    if (e.clientX < bars.left) set(level - 1);
    else set(Math.ceil(((e.clientX - bars.left) / bars.width) * BARS));
  };
  return (
    <div
      className="mi mi--row"
      role="slider"
      tabIndex={0}
      data-help="change"
      data-sound="none"
      aria-label={t(site.settings.volume)}
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={Math.round((level / BARS) * 100)}
      aria-valuetext={`${Math.round((level / BARS) * 100)}%`}
      onKeyDown={onKeyDown}
      onClick={onClick}
    >
      <span className="mi__label">{t(site.settings.volume)}</span>
      <span className="bars" aria-hidden="true">
        {Array.from({ length: BARS }, (_, i) => (
          <i key={i} className={i < level ? 'is-on' : ''} style={{ height: `${((4 * (BARS - i) + 20 * i) / BARS / 20) * 100}%` }} />
        ))}
      </span>
    </div>
  );
}
