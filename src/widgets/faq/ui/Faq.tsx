import { useState, type KeyboardEvent } from 'react';
import { site, type PlatformId } from '@/shared/config';
import { useLang } from '@/shared/lib/i18n';
import type { Os } from '@/shared/lib/platform';
import { play } from '@/shared/lib/sfx';
import { Rich } from '@/shared/ui/Rich';
import { Screen } from '@/shared/ui/Screen';
import './Faq.css';

export function Faq({ os }: { os: Os }) {
  const { t } = useLang();
  const f = site.faq;
  const [tab, setTab] = useState<PlatformId>(os === 'android' ? 'android' : 'pc');
  const [open, setOpen] = useState<number | null>(null);
  const flip = () => {
    setTab(tab === 'pc' ? 'android' : 'pc');
    setOpen(null);
  };
  const onKeyDown = (e: KeyboardEvent) => {
    if (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight') return;
    e.preventDefault();
    play('select');
    flip();
  };
  return (
    <Screen title={t(f.title)} art={f.art}>
      <button
        type="button"
        className="mi mi--row"
        data-help="change"
        aria-controls="faq"
        onClick={flip}
        onKeyDown={onKeyDown}
      >
        <span className="mi__label">{t(f.platform)}</span>
        <span className="mi__value">{t(f.names[tab])}</span>
      </button>
      <div id="faq" className="faq">
        {f.items[tab].map((item, i) => (
          <div key={`${tab}-${i}`} className="faq__item">
            <h2 className="faq__h">
              <button
                type="button"
                className="mi mi--small faq__q"
                aria-expanded={open === i}
                aria-controls={`faq-${i}`}
                data-sound={open === i ? 'back' : 'select'}
                onClick={() => setOpen(open === i ? null : i)}
              >
                <span className="mi__label">{t(item.q)}</span>
              </button>
            </h2>
            <div id={`faq-${i}`} className="faq__a screen__text" hidden={open !== i}>
              <p>
                <Rich text={t(item.a)} />
              </p>
            </div>
          </div>
        ))}
      </div>
    </Screen>
  );
}
