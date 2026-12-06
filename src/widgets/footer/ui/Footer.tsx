import { isSet, site } from '@/shared/config';
import { ExternalLink } from '@/shared/ui/ExternalLink';
import './Footer.css';

export function Footer() {
  const f = site.footer;
  return (
    <footer className="footer edge">
      <p className="footer__disclaimer">{f.disclaimer}</p>
      <p>
        {f.copyright}
        {isSet(f.licenseUrl) && (
          <>
            {' · '}
            <ExternalLink href={f.licenseUrl}>{f.license}</ExternalLink>
          </>
        )}
      </p>
      <p>{isSet(f.creditsUrl) ? <ExternalLink href={f.creditsUrl}>{f.credits}</ExternalLink> : f.credits}</p>
      <p>
        {f.testers.title}
        {f.testers.people.map((p, i) => (
          <span key={p.url}>
            {' '}
            <span className="footer__nowrap">
              <ExternalLink href={p.url}>{p.name}</ExternalLink>
              {i < f.testers.people.length - 1 && ','}
            </span>
          </span>
        ))}
      </p>
      <p>
        {f.siteVersion} {site.version}
      </p>
    </footer>
  );
}
