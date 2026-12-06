import { site, type Feature } from '@/shared/config';
import { useLang } from '@/shared/lib/i18n';
import './StatCard.css';

export function StatCard({ item }: { item: Feature }) {
  const { t } = useLang();
  return (
    <article className="stat">
      <h2 className="stat__title edge">
        <img className="stat__icon" src={`${site.images.icons}${item.icon}.png`} alt="" width={32} height={32} loading="lazy" />
        {t(item.title)}
      </h2>
      <p className="stat__text">{t(item.text)}</p>
      <p className="stat__line">
        <span className="stat__label">{t(item.stat.label)}</span>
        <span className="stat__value">{t(item.stat.value)}</span>
      </p>
    </article>
  );
}
