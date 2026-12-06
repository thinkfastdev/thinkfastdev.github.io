import { site } from '@/shared/config';
import { useLang } from '@/shared/lib/i18n';
import { passed } from '../model/passed';
import './Download.css';

export function MissionPassed() {
  const { t } = useLang();
  const count = passed.useValue();
  const { banner } = site.downloads;
  return (
    <div className="passed" role="status">
      {count > 0 && (
        <div className="passed__box" key={count}>
          <p className="passed__title edge">{t(banner.title)}</p>
          <p className="passed__text edge">{t(banner.text)}</p>
          <p className="passed__respect edge" aria-hidden="true">
            {t(banner.respect)}
          </p>
        </div>
      )}
    </div>
  );
}
