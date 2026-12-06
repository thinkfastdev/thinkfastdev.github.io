import { MusicOption, MusicVolumeOption, SoundOption, VolumeOption } from '@/features/sound';
import { site } from '@/shared/config';
import { Screen } from '@/shared/ui/Screen';
import './Settings.css';

export function Settings() {
  const s = site.settings;
  return (
    <Screen title={s.title} art={s.art} className="settings">
      <ul className="settings__list" role="list">
        <li>
          <MusicOption />
        </li>
        <li>
          <MusicVolumeOption />
        </li>
        <li>
          <SoundOption />
        </li>
        <li>
          <VolumeOption />
        </li>
      </ul>
    </Screen>
  );
}
