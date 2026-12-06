import { socialIcon } from '@/shared/assets/social';
import { isSet, site } from '@/shared/config';
import { ExternalLink } from '@/shared/ui/ExternalLink';
import { Screen } from '@/shared/ui/Screen';
import './Community.css';

export function Community() {
  const c = site.community;
  const links = c.items.filter((link) => isSet(link.url));
  return (
    <Screen title={c.title} art={c.art}>
      <ul className="links screen__text" role="list">
        {links.map((link) => (
          <li key={link.url}>
            <ExternalLink className="mi mi--row mi--small links__item" href={link.url}>
              <span className="mi__label">{link.title}</span>
              <span className="links__icon" aria-hidden="true">
                <i style={{ maskImage: `url("${socialIcon(link.icon)}")` }} />
              </span>
            </ExternalLink>
            <p className="links__text">{link.text}</p>
          </li>
        ))}
      </ul>
    </Screen>
  );
}
