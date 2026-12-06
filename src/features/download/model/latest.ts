import { useEffect } from 'react';
import { site, type GithubFallbackRepo } from '@/shared/config';
import { createStore } from '@/shared/lib/store';

export type ContribDay = { date: string; count: number; level: number };

export type GithubLiveProfile = {
  name: string;
  login: string;
  avatarUrl: string;
  location: string;
  publicRepos: number;
  followers: number;
  following: number;
  year: number;
  yearContributions: number;
  days: ContribDay[];
  repos: GithubFallbackRepo[];
  loaded: boolean;
};

const currentYear = new Date().getFullYear();

const initial: GithubLiveProfile = {
  name: site.profile.fallback.name,
  login: site.profile.username,
  avatarUrl: site.profile.fallback.avatarUrl,
  location: site.profile.fallback.location,
  publicRepos: site.profile.fallback.publicRepos,
  followers: site.profile.fallback.followers,
  following: site.profile.fallback.following,
  year: currentYear,
  yearContributions: site.profile.fallback.yearContributions,
  days: [],
  repos: site.profile.fallback.repos,
  loaded: false,
};

const profileStore = createStore<GithubLiveProfile>(initial);
let requested = false;

async function loadGithubProfile() {
  const user = encodeURIComponent(site.profile.username);
  const year = new Date().getFullYear();

  const [userRes, reposRes, contribRes] = await Promise.allSettled([
    fetch(`https://api.github.com/users/${user}`).then((r) => (r.ok ? r.json() : null)),
    fetch(`https://api.github.com/users/${user}/repos?sort=updated&per_page=5`).then((r) => (r.ok ? r.json() : null)),
    fetch(`https://github-contributions-api.jogruber.de/v4/${user}?y=${year}`).then((r) => (r.ok ? r.json() : null)),
  ]);

  const next = { ...profileStore.get(), year, loaded: true };

  if (userRes.status === 'fulfilled' && userRes.value && typeof userRes.value === 'object') {
    const u = userRes.value as Record<string, unknown>;
    if (typeof u.name === 'string' && u.name.trim()) next.name = u.name;
    if (typeof u.login === 'string' && u.login.trim()) next.login = u.login;
    if (typeof u.avatar_url === 'string' && u.avatar_url.startsWith('https://')) next.avatarUrl = u.avatar_url;
    if (typeof u.location === 'string' && u.location.trim()) next.location = u.location;
    if (typeof u.public_repos === 'number') next.publicRepos = u.public_repos;
    if (typeof u.followers === 'number') next.followers = u.followers;
    if (typeof u.following === 'number') next.following = u.following;
  }

  if (reposRes.status === 'fulfilled' && Array.isArray(reposRes.value)) {
    const parsed: GithubFallbackRepo[] = [];
    for (const raw of reposRes.value) {
      if (!raw || typeof raw !== 'object') continue;
      const r = raw as Record<string, unknown>;
      if (typeof r.name === 'string' && typeof r.html_url === 'string') {
        parsed.push({
          name: r.name,
          language: typeof r.language === 'string' && r.language ? r.language : 'Repo',
          url: r.html_url,
        });
      }
    }
    if (parsed.length > 0) next.repos = parsed;
  }

  if (contribRes.status === 'fulfilled' && contribRes.value && typeof contribRes.value === 'object') {
    const c = contribRes.value as { total?: Record<string, unknown>; contributions?: unknown };
    const totalVal = c.total?.[String(year)];
    if (typeof totalVal === 'number') {
      next.yearContributions = totalVal;
    }
    if (Array.isArray(c.contributions)) {
      const todayIso = new Date().toISOString().slice(0, 10);
      let sumSoFar = 0;
      const days: ContribDay[] = [];
      for (const entry of c.contributions) {
        if (!entry || typeof entry !== 'object') continue;
        const d = entry as Record<string, unknown>;
        if (typeof d.date === 'string' && typeof d.count === 'number' && typeof d.level === 'number') {
          days.push({ date: d.date, count: d.count, level: d.level });
          if (d.date <= todayIso) sumSoFar += d.count;
        }
      }
      if (days.length > 0) {
        next.days = days;
        if (sumSoFar > 0) next.yearContributions = sumSoFar;
      }
    }
  }

  profileStore.set(next);
}

export function useGithubProfile(): GithubLiveProfile {
  useEffect(() => {
    if (requested) return;
    requested = true;
    loadGithubProfile().catch(() => undefined);
  }, []);
  return profileStore.useValue();
}
