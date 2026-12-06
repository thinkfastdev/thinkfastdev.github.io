import { notifyDownload, useGithubProfile } from '@/features/download';
import { site } from '@/shared/config';
import type { Os } from '@/shared/lib/platform';
import { ExternalLink } from '@/shared/ui/ExternalLink';
import { Screen } from '@/shared/ui/Screen';
import './Downloads.css';

export function Downloads(_props: { os: Os }) {
  const p = site.profile;
  const gh = useGithubProfile();
  const githubUrl = `https://github.com/${gh.login}`;

  return (
    <Screen title={p.title} art={p.art}>
      <ul role="list">
        <li>
          <a
            className="mi mi--row"
            href={githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            data-sound="none"
            onClick={notifyDownload}
          >
            <span className="mi__label">{p.openButton}</span>
            <span className="mi__value">@{gh.login}</span>
          </a>
        </li>
      </ul>

      <section className="dl screen__text" aria-labelledby="gh-title">
        <div className="dl__header">
          <img className="dl__avatar" src={gh.avatarUrl} alt="" width={72} height={72} />
          <div>
            <h2 id="gh-title" className="dl__name edge">
              {gh.name}
            </h2>
            <p className="screen__label dl__handle">
              @{gh.login}
              {gh.location ? ` · ${gh.location}` : ''}
            </p>
          </div>
        </div>

        <dl className="dl__facts">
          <div className="dl__contrib-stat">
            <dt>
              {p.labels.contributions} ({gh.year})
            </dt>
            <dd className="dl__big edge">{gh.yearContributions.toLocaleString('en-US')}</dd>
          </div>
          <div>
            <dt>{p.labels.repos}</dt>
            <dd>{gh.publicRepos}</dd>
          </div>
          <div>
            <dt>{p.labels.followers}</dt>
            <dd>{gh.followers}</dd>
          </div>
          <div>
            <dt>{p.labels.following}</dt>
            <dd>{gh.following}</dd>
          </div>
        </dl>

        {gh.days.length > 0 && (
          <div className="dl__graph-wrap">
            <h3 className="screen__label">
              {p.labels.activity} · {gh.year}
            </h3>
            <div
              className="dl__grid"
              role="img"
              aria-label={`${gh.yearContributions.toLocaleString('en-US')} GitHub contributions in ${gh.year}`}
            >
              {gh.days.map((d) => (
                <i key={d.date} className={`dl__cell dl__cell--${d.level}`} title={`${d.date}: ${d.count}`} />
              ))}
            </div>
          </div>
        )}
      </section>

      <div className="dl__repos">
        <p className="screen__label dl__repos-label">{p.labels.recentRepos}</p>
        <ul role="list">
          {gh.repos.map((repo) => (
            <li key={repo.url}>
              <ExternalLink className="mi mi--row mi--small" href={repo.url}>
                <span className="mi__label">{repo.name}</span>
                <span className="mi__value">{repo.language}</span>
              </ExternalLink>
            </li>
          ))}
        </ul>
      </div>
    </Screen>
  );
}
