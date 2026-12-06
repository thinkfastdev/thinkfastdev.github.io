import { useState, type KeyboardEvent } from 'react';
import { ReleaseCard } from '@/entities/release';
import { site, type PlatformId } from '@/shared/config';
import { formatDate } from '@/shared/lib/format';
import { useLang } from '@/shared/lib/i18n';
import type { Os } from '@/shared/lib/platform';
import { play } from '@/shared/lib/sfx';
import { Screen } from '@/shared/ui/Screen';
import './Changelog.css';

export function Changelog(_props: { os: Os }) {
  const { t, lang } = useLang();
  const c = site.changelog;
  const [tab, setTab] = useState<PlatformId>('pc');
  const [all, setAll] = useState(true);
  const [picked, setOpen] = useState<string | null>();
  const items = c.items[tab];
  const open = picked === undefined ? items[0]?.version : picked;
  const shown = all ? items : items.slice(0, c.shown);
  const flip = () => {
    setTab(tab === 'pc' ? 'android' : 'pc');
    setOpen(undefined);
  };
  const onKeyDown = (e: KeyboardEvent) => {
    if (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight') return;
    e.preventDefault();
    play('select');
    flip();
  };
  return (
    <Screen title={t(c.title)} art={c.art}>
      <button
        type="button"
        className="mi mi--row"
        data-help="change"
        aria-controls="releases"
        onClick={flip}
        onKeyDown={onKeyDown}
      >
        <span className="mi__label">{t(c.platform)}</span>
        <span className="mi__value">{t(c.names[tab])}</span>
      </button>
      <ul id="releases" className="slots" role="list">
        {shown.map((release, i) => {
          const on = open === release.version;
          const dateStr = t(release.date);
          return (
            <li key={release.version}>
              <button
                type="button"
                className="mi mi--row slots__slot"
                aria-expanded={on}
                aria-controls={`release-${i}`}
                data-sound={on ? 'back' : 'select'}
                onClick={() => setOpen(on ? null : release.version)}
              >
                <span className="mi__label">
                  {i + 1}: {release.version}
                </span>
                <span className="mi__value">{formatDate(dateStr, lang)}</span>
              </button>
              <div id={`release-${i}`} hidden={!on}>
                <ReleaseCard release={release} />
              </div>
            </li>
          );
        })}
      </ul>
      {items.length > c.shown && (
        <button
          type="button"
          className="mi mi--small slots__more"
          aria-expanded={all}
          data-sound={all ? 'back' : 'select'}
          onClick={() => setAll(!all)}
        >
          <span className="mi__label">{t(all ? site.ui.showLess : site.ui.showMore)}</span>
        </button>
      )}
    </Screen>
  );
}
