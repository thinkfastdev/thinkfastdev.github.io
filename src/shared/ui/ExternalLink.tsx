import type { ReactNode } from 'react';
import { site } from '../config/site';

type Props = { href: string; className?: string; children: ReactNode };

export function ExternalLink({ href, className, children }: Props) {
  return (
    <a className={className} href={href} target="_blank" rel="noopener noreferrer">
      {children}
      <span className="sr-only"> ({site.ui.opensNewTab})</span>
    </a>
  );
}
