import type { KeyboardEvent, MouseEvent } from 'react';
import { site } from '@/shared/config';
import { play, setEnabled, setMusicEnabled, setMusicVolume, setVolume, useMusic, useSound } from '@/shared/lib/sfx';
import './SoundOptions.css';

const BARS = 16;

function ToggleRow({ label, enabled, onFlip }: { label: string; enabled: boolean; onFlip: () => void }) {
  const onKeyDown = (e: KeyboardEvent) => {
    if (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight') return;
    e.preventDefault();
    onFlip();
  };
  return (
    <button
      type="button"
      className="mi mi--row"
      data-help="change"
      data-sound="none"
      aria-pressed={enabled}
      onClick={onFlip}
      onKeyDown={onKeyDown}
    >
      <span className="mi__label">{label}</span>
      <span className="mi__value">{enabled ? site.settings.on : site.settings.off}</span>
    </button>
  );
}

function BarSlider({
  label,
  value,
  onChange,
  previewSound,
}: {
  label: string;
  value: number;
  onChange: (next: number) => void;
  previewSound?: boolean;
}) {
  const level = Math.round(value * BARS);
  const set = (next: number) => {
    const bars = Math.min(BARS, Math.max(0, next));
    if (bars === level) return;
    onChange(bars / BARS);
    if (previewSound) play('noise');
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
      aria-label={label}
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={Math.round((level / BARS) * 100)}
      aria-valuetext={`${Math.round((level / BARS) * 100)}%`}
      onKeyDown={onKeyDown}
      onClick={onClick}
    >
      <span className="mi__label">{label}</span>
      <span className="bars" aria-hidden="true">
        {Array.from({ length: BARS }, (_, i) => (
          <i key={i} className={i < level ? 'is-on' : ''} style={{ height: `${((4 * (BARS - i) + 20 * i) / BARS / 20) * 100}%` }} />
        ))}
      </span>
    </div>
  );
}

export function MusicOption() {
  const { enabled } = useMusic();
  return (
    <ToggleRow
      label={site.settings.music}
      enabled={enabled}
      onFlip={() => {
        setMusicEnabled(!enabled);
        play('select');
      }}
    />
  );
}

export function MusicVolumeOption() {
  const { volume } = useMusic();
  return (
    <BarSlider
      label={site.settings.musicVolume}
      value={volume}
      onChange={(next) => {
        if (next > 0) setMusicEnabled(true);
        setMusicVolume(next);
      }}
    />
  );
}

export function SoundOption() {
  const { enabled } = useSound();
  return (
    <ToggleRow
      label={site.settings.sound}
      enabled={enabled}
      onFlip={() => {
        setEnabled(!enabled);
        if (!enabled) play('select');
      }}
    />
  );
}

export function VolumeOption() {
  const { volume } = useSound();
  return <BarSlider label={site.settings.volume} value={volume} onChange={setVolume} previewSound />;
}
