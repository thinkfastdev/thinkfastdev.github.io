import { useLayoutEffect, useRef, type ReactNode } from 'react';
import { site } from '../config/site';
import { useLang } from '../lib/i18n';
import { useMenu } from '../lib/menu';
import { goBack } from '../lib/router';
import './Screen.css';

type Props = {
  title: string;
  art: string;
  heading?: ReactNode;
  main?: boolean;
  first?: (root: HTMLElement) => HTMLElement | null;
  className?: string;
  children: ReactNode;
};

const placeOf = (art: string) => (/back5\./.test(art) ? 'center' : /back8\./.test(art) ? 'wide' : 'right');

export function Screen({ title, art, heading, main = false, first, className = '', children }: Props) {
  const { t } = useLang();
  const ref = useRef<HTMLElement>(null);
  useLayoutEffect(() => {
    window.scrollTo(0, 0);
  }, []);
  useMenu(ref, { onBack: main ? undefined : goBack, first });
  return (
    <section ref={ref} className={`screen ${className}`} aria-labelledby="screen-title">
      <img className={`screen__art screen__art--${placeOf(art)}`} src={art} alt="" />
      <h1 id="screen-title" className="screen__title">
        {heading ?? title}
      </h1>
      <div className="screen__body">{children}</div>
      {!main && (
        <button type="button" className="mi screen__back" data-sound="back" data-help="back" onClick={goBack}>
          <span className="mi__label">{t(site.ui.back)}</span>
        </button>
      )}
    </section>
  );
}
