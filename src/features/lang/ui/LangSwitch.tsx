import type { KeyboardEvent } from 'react';
import { site, type Lang } from '@/shared/config';
import { setLang, useLang } from '@/shared/lib/i18n';
import { play } from '@/shared/lib/sfx';
import './LangSwitch.css';

const LANGS: Lang[] = ['tr', 'en'];

export function LangSwitch({ className = '' }: { className?: string }) {
  const { lang } = useLang();
  return (
    <div className={`lang-switch ${className}`} role="group" aria-label="Dil / Language">
      {LANGS.map((code) => (
        <button
          key={code}
          type="button"
          lang={code}
          className="mi mi--small lang-switch__item"
          data-axis="x"
          aria-pressed={code === lang}
          aria-label={site.settings.languages[code]}
          onClick={() => setLang(code)}
        >
          <span className="mi__label">{code.toUpperCase()}</span>
        </button>
      ))}
    </div>
  );
}

export function LangOption() {
  const { lang, t } = useLang();
  const other = () => setLang(lang === 'tr' ? 'en' : 'tr');
  const onKeyDown = (e: KeyboardEvent) => {
    if (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight') return;
    e.preventDefault();
    play('select');
    other();
  };
  return (
    <button type="button" className="mi mi--row" data-help="change" onClick={other} onKeyDown={onKeyDown}>
      <span className="mi__label">{t(site.settings.language)}</span>
      <span className="mi__value" lang={lang}>
        {site.settings.languages[lang]}
      </span>
    </button>
  );
}
