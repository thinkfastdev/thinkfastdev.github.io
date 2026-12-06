import { useEffect, useState } from 'react';
import { site } from '../config/site';
import { useLang } from '../lib/i18n';
import './Helper.css';

const TEXT = { select: site.ui.helpSelect, back: site.ui.helpBack, change: site.ui.helpChange } as const;
type Kind = keyof typeof TEXT;

export function Helper() {
  const { t } = useLang();
  const [kind, setKind] = useState<Kind | null>(null);
  useEffect(() => {
    const update = () => {
      const el = document.activeElement as HTMLElement | null;
      setKind(el?.matches('.mi') ? ((el.dataset.help as Kind | undefined) ?? 'select') : null);
    };
    const later = () => requestAnimationFrame(update);
    document.addEventListener('focusin', update);
    document.addEventListener('focusout', later);
    return () => {
      document.removeEventListener('focusin', update);
      document.removeEventListener('focusout', later);
    };
  }, []);
  if (!kind) return null;
  return (
    <p className="helper" aria-hidden="true">
      {t(TEXT[kind])}
    </p>
  );
}
