import { StatCard } from '@/entities/stat';
import { site } from '@/shared/config';
import { Screen } from '@/shared/ui/Screen';
import './Stats.css';

export function Stats() {
  const s = site.stats;
  return (
    <Screen title={s.title} art={s.art}>
      <ul className="stats" role="list">
        {s.items.map((item, i) => (
          <li key={i}>
            <StatCard item={item} />
          </li>
        ))}
      </ul>
    </Screen>
  );
}
