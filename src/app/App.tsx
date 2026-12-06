import { useEffect } from 'react';
import { LandingPage } from '@/pages/landing';
import { site } from '@/shared/config';
import { unlock } from '@/shared/lib/sfx';

export function App() {
  useEffect(() => {
    document.documentElement.lang = 'en';
    document.querySelector('meta[name="description"]')?.setAttribute('content', site.meta.description);
    const onFirstGesture = () => unlock();
    window.addEventListener('pointerdown', onFirstGesture, { once: true });
    window.addEventListener('keydown', onFirstGesture, { once: true });
    return () => {
      window.removeEventListener('pointerdown', onFirstGesture);
      window.removeEventListener('keydown', onFirstGesture);
    };
  }, []);
  return <LandingPage />;
}
