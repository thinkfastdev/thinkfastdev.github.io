import { site, type Feature } from '@/shared/config';
import './StatCard.css';

export function StatCard({ item }: { item: Feature }) {
  return (
    <article className="stat">
      <h2 className="stat__title edge">
        <img className="stat__icon" src={`${site.images.icons}${item.icon}.png`} alt="" width={32} height={32} loading="lazy" />
        {item.title}
      </h2>
      <p className="stat__text">{item.text}</p>
      <p className="stat__line">
        <span className="stat__label">{item.stat.label}</span>
        <span className="stat__value">{item.stat.value}</span>
      </p>
    </article>
  );
}
