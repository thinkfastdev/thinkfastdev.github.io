export type PlatformId = 'pc' | 'android';
export type SoundName = 'highlight' | 'select' | 'back' | 'error' | 'noise' | 'start' | 'mission';
export type ScreenId = 'profile' | 'briefing' | 'experience' | 'stats' | 'links' | 'options';

export const isSet = (value: string | undefined): value is string => !!value && !value.trim().startsWith('[');

export type MenuItem = { id: ScreenId; label: string };
export type Fact = { label: string; value: string };
export type Feature = { icon: string; title: string; text: string; stat: { label: string; value: string } };
export type Link = { icon: string; title: string; text: string; url: string };
export type Release = {
  version: string;
  date: string;
  url: string;
  note?: string;
  items: string[];
};

export type GithubFallbackRepo = {
  name: string;
  language: string;
  url: string;
};

type Screen = { title: string; art: string };

export type Site = {
  version: string;
  siteUrl: string;
  meta: { title: string; description: string; ogImage: string };
  images: { logo: string; menuArt: string; splashArt: string[]; icons: string };
  ui: {
    mainMenu: string;
    back: string;
    showMore: string;
    showLess: string;
    opensNewTab: string;
    helpSelect: string;
    helpBack: string;
    helpChange: string;
  };
  menu: MenuItem[];
  splash: { loading: string; pressKey: string; tapScreen: string; tip: string; tips: string[] };
  briefing: Screen & { mission: string; paragraphs: string[]; facts: Fact[] };
  stats: Screen & { items: Feature[] };
  profile: Screen & {
    username: string;
    openButton: string;
    nekowebButton: string;
    nekowebUrl: string;
    labels: {
      contributions: string;
      repos: string;
      followers: string;
      following: string;
      activity: string;
      recentRepos: string;
    };
    banner: { title: string; text: string; respect: string };
    fallback: {
      name: string;
      avatarUrl: string;
      location: string;
      publicRepos: number;
      followers: number;
      following: number;
      yearContributions: number;
      repos: GithubFallbackRepo[];
    };
  };
  community: Screen & { items: Link[] };
  changelog: Screen & {
    shown: number;
    details: string;
    platform: string;
    names: Record<PlatformId, string>;
    items: Record<PlatformId, Release[]>;
  };
  footer: {
    disclaimer: string;
    copyright: string;
    license: string;
    licenseUrl: string;
    credits: string;
    creditsUrl: string;
    testers: { title: string; people: { name: string; url: string }[] };
    siteVersion: string;
  };
  settings: Screen & {
    music: string;
    musicVolume: string;
    sound: string;
    volume: string;
    on: string;
    off: string;
  };
  music: string;
  sounds: Record<SoundName, string>;
};
