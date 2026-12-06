import { useState } from 'react';
import { DownloadButton, useDownload } from '@/features/download';
import { isSet, site, type PlatformId } from '@/shared/config';
import { formatDate } from '@/shared/lib/format';
import { useLang } from '@/shared/lib/i18n';
import type { Os } from '@/shared/lib/platform';
import { ExternalLink } from '@/shared/ui/ExternalLink';
import { Rich } from '@/shared/ui/Rich';
import { Screen } from '@/shared/ui/Screen';
import './Downloads.css';

export function Downloads(_props: { os: Os }) {
  const { t, lang } = useLang();
  const d = site.downloads;
  const mine: PlatformId = 'pc';
  const [shown, setShown] = useState<PlatformId>(mine);
  const item = useDownload(d.items.find((it) => it.id === shown) ?? d.items[0]);
  const dateText = t(item.date);
  return (
    <Screen title={t(d.title)} art={d.art} first={(root) => root.querySelector(`[data-download="${mine}"]`)}>
      <ul role="list">
        {d.items.map((it) => (
          <li key={it.id}>
            <DownloadButton item={it} onFocus={() => setShown(it.id)} />
          </li>
        ))}
      </ul>
      <section className="dl screen__text" aria-labelledby="dl-title">
        <img
          className="dl__logo"
          src={item.id === 'android' ? site.images.logoAndroid : site.images.logo}
          alt=""
          loading="lazy"
        />
        <h2 id="dl-title" className="screen__label">
          {t(item.title)}
        </h2>
        <dl className="dl__facts">
          <div>
            <dt>{t(d.version)}</dt>
            <dd>{item.version}</dd>
          </div>
          <div>
            <dt>{t(d.size)}</dt>
            <dd>{t(item.size)}</dd>
          </div>
          <div>
            <dt>{t(d.date)}</dt>
            <dd>{formatDate(dateText, lang)}</dd>
          </div>
          <div>
            <dt>{t(d.file)}</dt>
            <dd>
              <code>{item.file}</code>
            </dd>
          </div>
          {item.sha256 && (
            <div className="dl__hash">
              <dt>{t(d.hash)}</dt>
              <dd>
                <code>{item.sha256}</code>
              </dd>
            </div>
          )}
        </dl>
        <h3 className="screen__label">{t(d.needs)}</h3>
        <ul className="dl__needs">
          {item.requirements.map((need, i) => (
            <li key={i}>
              <Rich text={t(need)} />
            </li>
          ))}
        </ul>
        <p className="dl__note">{t(d.sameVersion)}</p>
      </section>
      <ul role="list">
        {isSet(item.mirror.url) && (
          <li>
            <ExternalLink className="mi mi--row mi--small" href={item.mirror.url}>
              <span className="mi__label">{t(item.mirror.label)}</span>
            </ExternalLink>
          </li>
        )}
        {isSet(item.releases) && (
          <li>
            <ExternalLink className="mi mi--row mi--small" href={item.releases}>
              <span className="mi__label">{t(d.allReleases)}</span>
            </ExternalLink>
          </li>
        )}
      </ul>
    </Screen>
  );
}
