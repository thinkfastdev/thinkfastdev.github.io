import { isSet, site, type Release } from '@/shared/config';
import { ExternalLink } from '@/shared/ui/ExternalLink';
import { Rich } from '@/shared/ui/Rich';
import './ReleaseCard.css';

export function ReleaseCard({ release }: { release: Release }) {
  return (
    <div className="release screen__text">
      {release.note && <p className="release__note">{release.note}</p>}
      {release.items.length > 0 && (
        <ul className="release__items">
          {release.items.map((item, i) => (
            <li key={i}>
              <Rich text={item} />
            </li>
          ))}
        </ul>
      )}
      {isSet(release.url) && (
        <ExternalLink className="mi mi--small release__link" href={release.url}>
          <span className="mi__label">{site.changelog.details}</span>
        </ExternalLink>
      )}
    </div>
  );
}
