import { isSet, site } from '@/shared/config';
import { useLang } from '@/shared/lib/i18n';
import { ExternalLink } from '@/shared/ui/ExternalLink';
import './Footer.css';

export function Footer() {
  const { t } = useLang();
  const f = site.footer;
  return (
    <footer className="footer edge">
      <p className="footer__disclaimer">{t(f.disclaimer)}</p>
      <p>
        {f.copyright}
        {isSet(f.licenseUrl) && (
          <>
            {' · '}
            <ExternalLink href={f.licenseUrl}>{t(f.license)}</ExternalLink>
          </>
        )}
      </p>
      <p>{isSet(f.creditsUrl) ? <ExternalLink href={f.creditsUrl}>{t(f.credits)}</ExternalLink> : t(f.credits)}</p>
      <p>
        {t(f.testers.title)}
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
        {t(f.siteVersion)} {site.version}
      </p>
    </footer>
  );
}
