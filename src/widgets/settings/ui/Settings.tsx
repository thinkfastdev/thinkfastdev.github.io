import { LangOption } from '@/features/lang';
import { SoundOption, VolumeOption } from '@/features/sound';
import { site } from '@/shared/config';
import { useLang } from '@/shared/lib/i18n';
import { Screen } from '@/shared/ui/Screen';
import './Settings.css';

export function Settings() {
  const { t } = useLang();
  const s = site.settings;
  return (
    <Screen title={t(s.title)} art={s.art} className="settings">
      <ul className="settings__list" role="list">
        <li>
          <SoundOption />
        </li>
        <li>
          <VolumeOption />
        </li>
        <li>
          <LangOption />
        </li>
      </ul>
    </Screen>
  );
}
