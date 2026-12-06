import type { ReactNode } from 'react';
import { site } from '../config/site';
import { useLang } from '../lib/i18n';

type Props = { href: string; className?: string; children: ReactNode };

export function ExternalLink({ href, className, children }: Props) {
  const { t } = useLang();
  return (
    <a className={className} href={href} target="_blank" rel="noopener noreferrer">
      {children}
      <span className="sr-only"> ({t(site.ui.opensNewTab)})</span>
    </a>
  );
}
