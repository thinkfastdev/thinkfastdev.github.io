import { useCallback, useEffect, useRef, useState } from 'react';
import { site } from '@/shared/config';
import { useLang } from '@/shared/lib/i18n';
import { isTouchOnly, prefersReducedMotion } from '@/shared/lib/platform';
import { play, unlock } from '@/shared/lib/sfx';
import './Splash.css';

const pickOne = <T,>(list: T[]) => list[Math.floor(Math.random() * list.length)];
const IGNORED_KEYS = ['Shift', 'Control', 'Alt', 'Meta', 'CapsLock', 'Tab', 'AltGraph', 'Fn', 'OS'];

export function Splash({ onDone }: { onDone: () => void }) {
  const { t } = useLang();
  const [art] = useState(() => pickOne(site.images.splashArt));
  const [tip] = useState(() => pickOne(site.splash.tips));
  const [touch] = useState(isTouchOnly);
  const [ready, setReady] = useState(false);
  const [leaving, setLeaving] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let alive = true;
    const wait = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));
    const pic = new Image();
    pic.src = art;
    const loaded = Promise.all([
      wait(prefersReducedMotion() ? 0 : 1500),
      pic.decode().catch(() => undefined),
      document.fonts ? document.fonts.ready.catch(() => undefined) : undefined,
    ]);
    Promise.race([loaded, wait(5000)]).then(() => {
      if (alive) setReady(true);
    });
    return () => {
      alive = false;
    };
  }, []);

  const leave = useCallback(() => {
    if (leaving) return;
    unlock();
    play('start');
    setLeaving(true);
    setTimeout(onDone, prefersReducedMotion() ? 0 : 320);
  }, [leaving, onDone]);

  useEffect(() => {
    rootRef.current?.focus({ preventScroll: true });
    const onKey = (e: KeyboardEvent) => {
      if (IGNORED_KEYS.includes(e.key)) return;
      e.preventDefault();
      leave();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [leave]);

  return (
    <div
      ref={rootRef}
      tabIndex={-1}
      className={`splash${leaving ? ' is-leaving' : ''}`}
      role="dialog"
      aria-modal="true"
      aria-label={t(site.splash.loading)}
      onClick={leave}
    >
      <img className="splash__art" src={art} alt="" />
      <img className="splash__logo" src={site.images.logo} alt="thinkfast" width={372} height={127} />
      <div className="splash__tip edge">
        <p className="splash__tip-title">{t(site.splash.tip)}</p>
        <p className="splash__tip-text">{t(tip)}</p>
      </div>
      <p className={`splash__press${ready ? ' is-ready' : ''}`} aria-live="polite">
        {ready ? t(touch ? site.splash.tapScreen : site.splash.pressKey) : t(site.splash.loading)}
      </p>
      {!ready && (
        <div className="splash__bar" aria-hidden="true">
          <i />
        </div>
      )}
    </div>
  );
}
