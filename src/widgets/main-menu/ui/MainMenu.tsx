import { site } from '@/shared/config';
import { cameFrom, openScreen, urlOf } from '@/shared/lib/router';
import { Screen } from '@/shared/ui/Screen';
import './MainMenu.css';

export function MainMenu() {
  return (
    <Screen
      main
      className="main"
      title={site.ui.mainMenu}
      art={site.images.menuArt}
      heading={
        <>
          <img className="main__logo" src={site.images.logo} alt="thinkfast" width={372} height={127} />
          <span className="sr-only">{site.ui.mainMenu}</span>
        </>
      }
      first={(root) => root.querySelector(`[data-screen="${cameFrom()}"]`)}
    >
      <nav aria-label={site.ui.mainMenu}>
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
                <span className="mi__label">{item.label}</span>
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </Screen>
  );
}
