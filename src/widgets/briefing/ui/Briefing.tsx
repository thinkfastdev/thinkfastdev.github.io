import { site } from '@/shared/config';
import { useLang } from '@/shared/lib/i18n';
import { Rich } from '@/shared/ui/Rich';
import { Screen } from '@/shared/ui/Screen';
import './Briefing.css';

export function Briefing() {
  const { t } = useLang();
  const b = site.briefing;
  return (
    <Screen title={t(b.title)} art={b.art}>
      <div className="screen__text">
        <p className="screen__label">{t(b.mission)}</p>
        {b.paragraphs.map((p, i) => (
          <p key={i}>
            <Rich text={t(p)} />
          </p>
        ))}
      </div>
      <dl className="facts screen__text">
        {b.facts.map((fact, i) => (
          <div key={i} className="facts__row">
            <dt>{t(fact.label)}</dt>
            <dd>{t(fact.value)}</dd>
          </div>
        ))}
      </dl>
    </Screen>
  );
}
