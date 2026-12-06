import { useState, type KeyboardEvent } from 'react';
import { site, type PlatformId } from '@/shared/config';
import { useLang } from '@/shared/lib/i18n';
import type { Os } from '@/shared/lib/platform';
import { play } from '@/shared/lib/sfx';
import { Rich } from '@/shared/ui/Rich';
import { Screen } from '@/shared/ui/Screen';
import './Install.css';

export function Install({ os }: { os: Os }) {
  const { t } = useLang();
  const s = site.install;
  const [tab, setTab] = useState<PlatformId>(os === 'android' ? 'android' : 'pc');
  const flip = () => setTab(tab === 'pc' ? 'android' : 'pc');
  const onKeyDown = (e: KeyboardEvent) => {
    if (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight') return;
    e.preventDefault();
    play('select');
    flip();
  };
  const steps = s.tabs[tab];
  return (
    <Screen title={t(s.title)} art={s.art}>
      <button
        type="button"
        className="mi mi--row"
        data-help="change"
        aria-controls="install-steps"
        onClick={flip}
        onKeyDown={onKeyDown}
      >
        <span className="mi__label">{t(s.platform)}</span>
        <span className="mi__value">{t(steps.label)}</span>
      </button>
      <div id="install-steps" className="screen__text install">
        <ol className="steps" role="list">
          {steps.steps.map((step, i) => (
            <li key={i} className="steps__item">
              <span className="steps__n edge" aria-hidden="true">
                {i + 1}
              </span>
              <p>
                <Rich text={t(step)} />
              </p>
            </li>
          ))}
        </ol>
        {steps.notes.length > 0 && (
          <ul className="notes">
            {steps.notes.map((note, i) => (
              <li key={i}>
                <Rich text={t(note)} />
              </li>
            ))}
          </ul>
        )}
      </div>
    </Screen>
  );
}
