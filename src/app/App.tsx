import { useEffect } from 'react';
import { LandingPage } from '@/pages/landing';
import { site } from '@/shared/config';
import { useLang } from '@/shared/lib/i18n';

export function App() {
  const { lang, t } = useLang();
  useEffect(() => {
    document.documentElement.lang = lang;
    document.querySelector('meta[name="description"]')?.setAttribute('content', t(site.meta.description));
  }, [lang, t]);
  return <LandingPage />;
}
