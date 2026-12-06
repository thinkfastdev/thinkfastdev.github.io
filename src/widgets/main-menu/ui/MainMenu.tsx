import { LangSwitch } from '@/features/lang';
import { site } from '@/shared/config';
import { useLang } from '@/shared/lib/i18n';
import { cameFrom, openScreen, urlOf } from '@/shared/lib/router';
import { Screen } from '@/shared/ui/Screen';
import './MainMenu.css';

export function MainMenu() {
  const { t } = useLang();
  return (
    <Screen
      main
      className="main"
      title={t(site.ui.mainMenu)}
      art={site.images.menuArt}
      heading={
        <>
          <img className="main__logo" src={site.images.logo} alt="thinkfast" width={372} height={127} />
          <span className="sr-only">{t(site.ui.mainMenu)}</span>
        </>
      }
      first={(root) => root.querySelector(`[data-screen="${cameFrom()}"]`)}
    >
      <nav aria-label={t(site.ui.mainMenu)}>
        <ul className="main__items" role="list">
          {site.menu.map((item) => (
            <li key={item.id}>
              <a
                className="mi"
                href={urlOf(item.id)}
                data-screen={item.id}
                onClick={(e) => {
                  e.preventDefault();
                  openScreen(item.id);
                }}
              >
                <span className="mi__label">{t(item.label)}</span>
              </a>
            </li>
          ))}
        </ul>
      </nav>
      <LangSwitch className="main__lang" />
    </Screen>
  );
}
