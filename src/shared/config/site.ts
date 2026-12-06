import type { Site } from './types';

const GITHUB_URL = 'https://github.com/thinkfastdev';
const NEKOWEB_URL = 'https://thinkfast.nekoweb.org/';
const REPO_URL = 'https://github.com/thinkfastdev/thinkfastdev.github.io';
const ORIG_SITE_URL = 'https://karimov-akbar.github.io/sa-coop-landing/';
const ORIG_REPO_URL = 'https://github.com/Karimov-Akbar/sa-coop-landing';

export const site: Site = {
  version: '1.0',
  siteUrl: 'https://thinkfastdev.github.io/',

  meta: {
    title: 'Yağız (thinkfast)',
    description: 'Yağız (thinkfast) — 19-year-old software/AI engineer and researcher at CERN CMS from Türkiye.',
    ogImage: 'assets/img/og.jpg',
  },

  images: {
    logo: 'assets/img/logo.webp',
    menuArt: 'assets/img/bg/back8.webp',
    splashArt: [2, 3, 4, 6, 7].map((n) => `assets/img/bg/back${n}.webp`),
    icons: 'assets/img/icons/',
  },

  ui: {
    mainMenu: 'Main Menu',
    back: 'Back',
    showMore: 'Show more',
    showLess: 'Show less',
    opensNewTab: 'opens in a new tab',
    helpSelect: 'CLICK LMB / RETURN - SELECT',
    helpBack: 'CLICK LMB / RETURN - BACK',
    helpChange: 'LEFT / RIGHT - ADJUST',
  },

  menu: [
    { id: 'profile', label: 'Profile' },
    { id: 'briefing', label: 'Briefing' },
    { id: 'experience', label: 'Experience' },
    { id: 'stats', label: 'Stats' },
    { id: 'links', label: 'Links' },
    { id: 'options', label: 'Options' },
  ],

  splash: {
    loading: 'Loading',
    pressKey: 'Press any key',
    tapScreen: 'Tap the screen',
    tip: 'Note',
    tips: [
      'Surprise your unfinished project with another unfinished project.',
      'I don’t know how I managed to get a 5.00 GPA.',
      'I hate Nişantaşı.',
      'GAZAAAA!!',
      'Luka Doncic, Modric, Forza Horizon, Rockefeller.',
      'If you see this, ily.',
      'I love my gf Azra!',
      'Fun fact: Levent Alpoge is a mentor of mine!',
      'I love cats.',
      'meow.',
      'Vol2 RuleZ.',
      'Play Left 4 Dead 2.',
      'Play Disco Elysium before you die.',
    ],
  },

  briefing: {
    title: 'Briefing',
    art: 'assets/img/bg/back2.webp',
    mission: 'YAĞIZ · THINKFAST',
    paragraphs: [
      'I am a 19-year-old software/AI engineer and a researcher at CERN CMS from Türkiye. My work covers all sorts of things, from coding a silly site to reading pages and pages of research.',
      'I study AI and Physics at the National University of Singapore, and Tourism at Nişantaşı.',
    ],
    facts: [
      { label: 'Location', value: 'İstanbul, Türkiye / Singapore' },
      { label: 'NUS', value: 'Artificial Intelligence + Physics (5.00 Y1 GPA)' },
      { label: 'NISO', value: 'Tourism' },
      { label: 'Society', value: 'Mensa' },
    ],
  },

  stats: {
    title: 'Stats',
    art: 'assets/img/bg/back4.webp',
    items: [
      {
        icon: 'cj',
        title: 'Systems Languages',
        text: 'C, C++, Rust, Go, and Assembly.',
        stat: { label: 'Core', value: 'C++ / C / Rust' },
      },
      {
        icon: 'impound',
        title: 'General & Functional',
        text: 'Python, C#, Java, Kotlin, and Haskell.',
        stat: { label: 'Main', value: 'Python / C# / Java' },
      },
      {
        icon: 'light',
        title: 'Web & Typesetting',
        text: 'JavaScript, TypeScript, HTML, CSS, and LaTeX.',
        stat: { label: 'Stack', value: 'TS / JS / LaTeX' },
      },
      {
        icon: 'waypoint',
        title: 'Scientific Languages',
        text: 'Julia, MATLAB, Fortran, and R.',
        stat: { label: 'Numeric', value: 'Julia / Fortran / R' },
      },
      {
        icon: 'truck',
        title: 'ML, Physics & Linux',
        text: 'PyTorch, TensorFlow, scikit-learn, OpenCV, CMSSW, ROOT, HTCondor, WLCG, Ubuntu, and CachyOS.',
        stat: { label: 'OS & Grid', value: 'CachyOS / ROOT' },
      },
      {
        icon: 'tshirt',
        title: 'Spoken Languages',
        text: 'Turkish (Native), English (IELTS 9.0), and Mandarin (HSK 4). Trying to learn Japanese, Spanish, and Malay.',
        stat: { label: 'Spoken', value: 'TR / EN / HSK 4' },
      },
      {
        icon: 'datedisco',
        title: 'Anime',
        text: 'Monster, Bleach, Serial Experiments Lain, and Gundam.',
        stat: { label: 'Favorites', value: 'Anime' },
      },
      {
        icon: 'bigsmoke',
        title: 'Films',
        text: 'Hardcore Henry, Ghost in the Shell, There Will Be Blood, and Primer.',
        stat: { label: 'Favorites', value: 'Films' },
      },
    ],
  },

  profile: {
    title: 'Profile',
    art: 'assets/img/bg/back3.webp',
    username: 'thinkfastdev',
    openButton: 'Open GitHub profile',
    nekowebButton: 'Personal page (thinkfast.nekoweb.org)',
    nekowebUrl: NEKOWEB_URL,
    labels: {
      contributions: 'Contributions',
      repos: 'Public repos',
      followers: 'Followers',
      following: 'Following',
      activity: 'Contribution graph',
      recentRepos: 'Public repositories',
    },
    banner: {
      title: 'Mission passed!',
      text: 'GitHub opened',
      respect: 'Respect +',
    },
    fallback: {
      name: 'Yağız',
      avatarUrl: 'https://avatars.githubusercontent.com/u/216073682?v=4',
      location: 'Istanbul/Singapore',
      publicRepos: 5,
      followers: 1,
      following: 1,
      yearContributions: 4354,
      repos: [
        { name: 'thinkfastdev.github.io', language: 'TypeScript', url: REPO_URL },
        { name: 'Vol2Dist', language: 'Repo', url: `${GITHUB_URL}/Vol2Dist` },
        { name: 'thinkfastdev', language: 'Profile', url: `${GITHUB_URL}/thinkfastdev` },
        { name: 'CS2_SimpleRanks_2026', language: 'C#', url: `${GITHUB_URL}/CS2_SimpleRanks_2026` },
        { name: 'NLP-progress', language: 'Repo', url: `${GITHUB_URL}/NLP-progress` },
      ],
    },
  },

  community: {
    title: 'Links',
    art: 'assets/img/bg/back7.webp',
    items: [
      {
        icon: 'web.svg',
        title: 'thinkfast.nekoweb.org',
        text: 'Personal page',
        url: NEKOWEB_URL,
      },
      {
        icon: 'github.svg',
        title: 'GitHub · thinkfastdev',
        text: 'GitHub profile and repositories',
        url: GITHUB_URL,
      },
      {
        icon: 'web.svg',
        title: 'Original site · SA:COOP Landing',
        text: 'The original SA:COOP landing page by Akbar Karimov (@Karimov-Akbar)',
        url: ORIG_SITE_URL,
      },
      {
        icon: 'github.svg',
        title: 'Karimov-Akbar/sa-coop-landing',
        text: 'Source repository of the original site by Akbar Karimov',
        url: ORIG_REPO_URL,
      },
    ],
  },

  changelog: {
    title: 'Experience',
    art: 'assets/img/bg/back2.webp',
    shown: 8,
    details: 'Details',
    platform: 'Track',
    names: {
      pc: 'Engineering & research',
      android: 'Writing & localization',
    },
    items: {
      pc: [
        {
          version: 'CERN (CMS Collaboration)',
          date: 'Research',
          url: '',
          items: [
            'Computing systems and data pipelines using `CMSSW`, `HTCondor`, `WLCG`, and `ROOT`',
            'Machine learning and collision data reconstruction',
          ],
        },
        {
          version: 'Valve [VIA CONTRACTOR]',
          date: 'Various Work',
          url: '',
          note: 'Contractor.',
          items: ['Navigation systems'],
        },
        {
          version: 'DeepMind',
          date: 'AI Intern',
          url: '',
          items: ['Large language model development'],
        },
      ],
      android: [
        {
          version: 'Yeşil Evren',
          date: 'Writing Team Lead',
          url: '',
          items: ['Articles on deep technology and system architectures'],
        },
        {
          version: 'HBO & INDEPENDENT',
          date: 'Localization',
          url: '',
          items: ['Subtitle and localization work across TV series and anime'],
        },
      ],
    },
  },

  footer: {
    disclaimer:
      'Personal website. Not affiliated with Rockstar Games or Take-Two Interactive. Grand Theft Auto and San Andreas are trademarks of their respective owners.',
    copyright: '© 2026 Yağız (thinkfastdev)',
    license: 'MIT License',
    licenseUrl: `${REPO_URL}/blob/main/LICENSE`,
    credits: 'Site design, menu code and sound setup adapted from the SA:COOP landing page by Akbar Karimov (@Karimov-Akbar).',
    creditsUrl: ORIG_REPO_URL,
    testers: {
      title: 'Original site maker:',
      people: [
        { name: '@Karimov-Akbar', url: 'https://github.com/Karimov-Akbar' },
        { name: 'SA:COOP Landing', url: ORIG_SITE_URL },
        { name: 'SA:COOP', url: 'https://github.com/Karimov-Akbar/sa-coop' },
      ],
    },
    siteVersion: 'Site version',
  },

  settings: {
    title: 'Options',
    art: 'assets/img/bg/back5.webp',
    music: 'Music',
    musicVolume: 'Music Volume',
    sound: 'SFX',
    volume: 'SFX Volume',
    on: 'On',
    off: 'Off',
  },

  music: 'assets/audio/crashtheme.mp3',

  sounds: {
    highlight: 'assets/audio/highlight.wav',
    select: 'assets/audio/select.wav',
    back: 'assets/audio/back.wav',
    error: 'assets/audio/error.wav',
    noise: 'assets/audio/noise.wav',
    start: 'assets/audio/start.wav',
    mission: 'assets/audio/mission.wav',
  },
};
