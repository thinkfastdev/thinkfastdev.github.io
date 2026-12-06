import { Fragment } from 'react';
import { isSet, site, type Release } from '@/shared/config';
import { useLang } from '@/shared/lib/i18n';
import { ExternalLink } from '@/shared/ui/ExternalLink';
import { Rich } from '@/shared/ui/Rich';
import './ReleaseCard.css';

export function ReleaseCard({ release }: { release: Release }) {
  const { t, lang } = useLang();
  const text = release.sections?.[lang] ?? [];
  return (
    <div className="release screen__text">
      {release.note && <p className="release__note">{t(release.note)}</p>}
      {text.length === 0 && release.items[lang].length > 0 && (
        <ul className="release__items">
          {release.items[lang].map((item, i) => (
            <li key={i}>
              <Rich text={item} />
            </li>
          ))}
        </ul>
      )}
      {text.map((section, i) => (
        <Fragment key={i}>
          <h3 className="screen__label">{section.title}</h3>
          <ul className="release__items release__items--text">
            {section.items.map((item, j) => (
              <li key={j}>
                <Rich text={item} />
              </li>
            ))}
          </ul>
        </Fragment>
      ))}
      {text.length === 0 && isSet(release.url) && (
        <ExternalLink className="mi mi--small release__link" href={release.url}>
          <span className="mi__label">{t(site.changelog.details)}</span>
        </ExternalLink>
      )}
    </div>
  );
}
