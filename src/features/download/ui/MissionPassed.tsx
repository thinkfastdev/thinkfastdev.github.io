import { site } from '@/shared/config';
import { passed } from '../model/passed';
import './Download.css';

export function MissionPassed() {
  const count = passed.useValue();
  const { banner } = site.profile;
  return (
    <div className="passed" role="status">
      {count > 0 && (
        <div className="passed__box" key={count}>
          <p className="passed__title edge">{banner.title}</p>
          <p className="passed__text edge">{banner.text}</p>
          <p className="passed__respect edge" aria-hidden="true">
            {banner.respect}
          </p>
        </div>
      )}
    </div>
  );
}
