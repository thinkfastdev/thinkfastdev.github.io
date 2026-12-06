export type Lang = 'tr' | 'en';
export type Text = Record<Lang, string>;
export type Phrase = string | Text;

export const isSet = (value: string | undefined): value is string => !!value && !value.trim().startsWith('[');

export type PlatformId = 'pc' | 'android';
export type SoundName = 'highlight' | 'select' | 'back' | 'error' | 'noise' | 'start' | 'mission';
export type ScreenId = 'profile' | 'briefing' | 'experience' | 'stats' | 'projects' | 'stack' | 'links' | 'options';

export type MenuItem = { id: ScreenId; label: Text };
export type Fact = { label: Text; value: Phrase };
export type Feature = { icon: string; title: Text; text: Text; stat: { label: Text; value: Phrase } };
export type Download = {
  id: PlatformId;
  title: Text;
  button: Text;
  version: string;
  size: Text;
  date: Phrase;
  file: string;
  url: string;
  sha256?: string;
  releases: string;
  mirror: { label: Text; url: string };
  requirements: Text[];
};
export type Steps = { label: Text; steps: Text[]; notes: Text[] };
export type Faq = { q: Text; a: Text };
export type Link = { icon: string; title: Phrase; text: Text; url: string };
export type ReleaseSection = { title: string; items: string[] };
export type Release = {
  version: string;
  date: Phrase;
  url: string;
  note?: Text;
  items: Record<Lang, string[]>;
  sections?: Record<Lang, ReleaseSection[]>;
};

type Screen = { title: Text; art: string };

export type Site = {
  version: string;
  siteUrl: string;
  meta: { title: string; description: Text; ogImage: string };
  images: { logo: string; logoAndroid: string; menuArt: string; splashArt: string[]; icons: string };
  ui: Record<
    | 'mainMenu'
    | 'back'
    | 'showMore'
    | 'showLess'
    | 'close'
    | 'prev'
    | 'next'
    | 'opensNewTab'
    | 'helpSelect'
    | 'helpBack'
    | 'helpChange',
    Text
  >;
  menu: MenuItem[];
  splash: { loading: Text; pressKey: Text; tapScreen: Text; tip: Text; tips: Text[] };
  briefing: Screen & { mission: Text; paragraphs: Text[]; facts: Fact[] };
  stats: Screen & { items: Feature[] };
  downloads: Screen & {
    units: { mb: Text; gb: Text };
    forYou: Text;
    version: Text;
    size: Text;
    date: Text;
    file: Text;
    hash: Phrase;
    needs: Text;
    allReleases: Text;
    sameVersion: Text;
    banner: { title: Text; text: Text; respect: Text };
    items: Download[];
  };
  install: Screen & { platform: Text; tabs: Record<PlatformId, Steps> };
  faq: Screen & { platform: Text; names: Record<PlatformId, Text>; items: Record<PlatformId, Faq[]> };
  community: Screen & { items: Link[] };
  changelog: Screen & {
    shown: number;
    details: Text;
    platform: Text;
    names: Record<PlatformId, Text>;
    items: Record<PlatformId, Release[]>;
  };
  footer: {
    disclaimer: Text;
    copyright: string;
    license: Text;
    licenseUrl: string;
    credits: Text;
    creditsUrl: string;
    testers: { title: Text; people: { name: string; url: string }[] };
    siteVersion: Text;
  };
  settings: Screen & { sound: Text; volume: Text; language: Text; on: Text; off: Text; languages: Record<Lang, string> };
  sounds: Record<SoundName, string>;
};
