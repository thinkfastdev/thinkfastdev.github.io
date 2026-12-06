import { StatCard } from '@/entities/stat';
import { site } from '@/shared/config';
import { useLang } from '@/shared/lib/i18n';
import { Screen } from '@/shared/ui/Screen';
import './Stats.css';

export function Stats() {
  const { t } = useLang();
  const s = site.stats;
  return (
    <Screen title={t(s.title)} art={s.art}>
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
