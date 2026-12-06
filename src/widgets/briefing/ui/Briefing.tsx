import { site } from '@/shared/config';
import { Rich } from '@/shared/ui/Rich';
import { Screen } from '@/shared/ui/Screen';
import './Briefing.css';

export function Briefing() {
  const b = site.briefing;
  return (
    <Screen title={b.title} art={b.art}>
      <div className="screen__text">
        <p className="screen__label">{b.mission}</p>
        {b.paragraphs.map((p, i) => (
          <p key={i}>
            <Rich text={p} />
          </p>
        ))}
      </div>
      <dl className="facts screen__text">
        {b.facts.map((fact, i) => (
          <div key={i} className="facts__row">
            <dt>{fact.label}</dt>
            <dd>{fact.value}</dd>
          </div>
        ))}
      </dl>
    </Screen>
  );
}
