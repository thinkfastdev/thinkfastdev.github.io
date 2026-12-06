import type { Site } from './types';

const GITHUB_URL = 'https://github.com/thinkfastdev';
const NEKOWEB_URL = 'https://thinkfast.nekoweb.org/';
const TWITTER_URL = 'https://x.com/thinkfastcs';
const REPO_URL = 'https://github.com/thinkfastdev/thinkfastdev.github.io';
const ORIG_SITE_URL = 'https://karimov-akbar.github.io/sa-coop-landing/';
const ORIG_REPO_URL = 'https://github.com/Karimov-Akbar/sa-coop-landing';

export const site: Site = {
  version: '1.0',
  siteUrl: 'https://thinkfastdev.github.io/',

  meta: {
    title: 'Yağız Efe Yıldırım (thinkfast)',
    description: {
      tr: 'Yağız Efe Yıldırım (thinkfast / thinkfastdev) — İstanbul merkezli yazılım mühendisi, yapay zeka araştırmacısı ve eski profesyonel Counter-Strike oyuncusu.',
      en: 'Yağız Efe Yıldırım (thinkfast / thinkfastdev) — software engineer, AI researcher, and former professional Counter-Strike player based in İstanbul, Türkiye.',
    },
    ogImage: 'assets/img/og.jpg',
  },

  images: {
    logo: 'assets/img/logo.webp',
    logoAndroid: 'assets/img/logo-android.webp',
    menuArt: 'assets/img/bg/back8.webp',
    splashArt: [2, 3, 4, 6, 7].map((n) => `assets/img/bg/back${n}.webp`),
    icons: 'assets/img/icons/',
  },

  ui: {
    mainMenu: { tr: 'Ana menü', en: 'Main Menu' },
    back: { tr: 'Geri', en: 'Back' },
    showMore: { tr: 'Daha fazla göster', en: 'Show more' },
    showLess: { tr: 'Daralt', en: 'Show less' },
    close: { tr: 'Kapat', en: 'Close' },
    prev: { tr: 'Önceki', en: 'Previous' },
    next: { tr: 'Sonraki', en: 'Next' },
    opensNewTab: { tr: 'yeni sekmede açılır', en: 'opens in a new tab' },
    helpSelect: { tr: 'SOL TIK / ENTER - SEÇ', en: 'CLICK LMB / RETURN - SELECT' },
    helpBack: { tr: 'SOL TIK / ENTER - GERİ', en: 'CLICK LMB / RETURN - BACK' },
    helpChange: { tr: 'SOL / SAĞ - DEĞİŞTİR', en: 'LEFT / RIGHT - ADJUST' },
  },

  menu: [
    { id: 'profile', label: { tr: 'Profil', en: 'Profile' } },
    { id: 'briefing', label: { tr: 'Hakkımda', en: 'Briefing' } },
    { id: 'experience', label: { tr: 'Deneyim', en: 'Experience' } },
    { id: 'stats', label: { tr: 'Yetenekler', en: 'Stats' } },
    { id: 'projects', label: { tr: 'Projeler', en: 'Projects' } },
    { id: 'stack', label: { tr: 'Teknoloji', en: 'Stack' } },
    { id: 'links', label: { tr: 'Bağlantılar', en: 'Links' } },
    { id: 'options', label: { tr: 'Ayarlar', en: 'Options' } },
  ],

  splash: {
    loading: { tr: 'Yükleniyor', en: 'Loading' },
    pressKey: { tr: 'Herhangi bir tuşa basın', en: 'Press any key' },
    tapScreen: { tr: 'Ekrana dokunun', en: 'Tap the screen' },
    tip: { tr: 'Not', en: 'Note' },
    tips: [
      {
        tr: 'Menüde ok tuşları, Enter ve Esc ile gezinebilirsiniz.',
        en: 'Use the arrow keys, Enter and Esc to move through the menu.',
      },
      {
        tr: 'Ana menünün altından veya Ayarlar ekranından TR ve EN arasında geçiş yapabilirsiniz.',
        en: 'Switch between TR and EN at the bottom of the main menu or in Options.',
      },
      {
        tr: 'Erken 2000’ler Web 1.0/2.0 tarzındaki diğer kişisel site thinkfast.nekoweb.org adresindedir.',
        en: 'The early-2000s Web 1.0/2.0 personal homepage is hosted at thinkfast.nekoweb.org.',
      },
      {
        tr: 'Klasik satrançta 1. d4 ve 2. b3 oynar; ezber yerine hesap için Freestyle Chess (Chess960) tercih eder.',
        en: 'Plays 1. d4 and 2. b3 in classical chess, and prefers Freestyle Chess (Chess960) over opening memorization.',
      },
      {
        tr: 'Memento Mori, Amor Fati.',
        en: 'Memento Mori, Amor Fati.',
      },
    ],
  },

  briefing: {
    title: { tr: 'Hakkımda', en: 'Briefing' },
    art: 'assets/img/bg/back2.webp',
    mission: {
      tr: 'Yağız Efe Yıldırım · thinkfast / thinkfastdev',
      en: 'Yağız Efe Yıldırım · thinkfast / thinkfastdev',
    },
    paragraphs: [
      {
        tr: 'İstanbul merkezli 19 yaşında bir yazılım mühendisi, yapay zeka araştırmacısı ve eski profesyonel Counter-Strike oyuncusuyum. Çalışmalarım düşük seviyeli sistem programlama, yüksek enerji fiziği veri hatları, oyun içi yapay zeka ve masaüstü/sunucu araçlarını kapsıyor.',
        en: 'I am a 19-year-old software engineer, AI researcher, and former professional Counter-Strike player from İstanbul, Türkiye. My work covers low-level systems engineering, high-energy physics computing pipelines, gameplay AI, and desktop/server tooling.',
      },
      {
        tr: 'Singapur Ulusal Üniversitesi’nde (NUS) Nükleer ve Parçacık Fiziği yandalıyla Yapay Zeka (BComp) 2. sınıf öğrencisiyim (1. sınıf 5.00 GPA; 2 kez Dean’s List ve Dean’s Scholar List). Aynı zamanda İstanbul Nişantaşı Üniversitesi Turizm Rehberliği bölümünde okuyor; üniversitenin ilk öğrenci kulübü olan Astronomi ve Uzay Kulübü’nün kurucu ortaklığını üstleniyorum.',
        en: 'I study Artificial Intelligence (BComp) with a minor in Nuclear & Particle Physics at the National University of Singapore (Year 2; 5.00 Year 1 GPA; 2x Dean’s List & Dean’s Scholar List), alongside Tourism Guidance at İstanbul Nişantaşı Üniversitesi, where I co-founded the university’s first student club, the Astronomy & Space Club (Astronomi ve Uzay Kulübü).',
      },
      {
        tr: '2022–2025 yılları arasında Astralis Talent, NAVI Junior, MOUZ NXT, Sangal, Istanbul Wildcats, SuperMassive ve Blood&Tears kadrolarında IGL ve AWPer olarak profesyonel Counter-Strike oynadım; 2025’te Aurora Gaming’de analist olarak görev aldım.',
        en: 'From 2022 to 2025 I competed professionally in Counter-Strike as an IGL and AWPer for Astralis Talent, NAVI Junior, MOUZ NXT, Sangal, Istanbul Wildcats, SuperMassive, and Blood&Tears, and worked as an analyst for Aurora Gaming in 2025.',
      },
    ],
    facts: [
      { label: { tr: 'Konum', en: 'Location' }, value: { tr: 'İstanbul, Türkiye / Singapur', en: 'İstanbul, Türkiye / Singapore' } },
      { label: { tr: 'NUS', en: 'NUS' }, value: { tr: 'Yapay Zeka BComp + Fizik Yandalı (5.00 GPA)', en: 'BComp AI + Physics Minor (5.00 Y1 GPA)' } },
      { label: { tr: 'İkinci bölüm', en: 'Second degree' }, value: { tr: 'İstanbul Nişantaşı Üni. · Turizm Rehberliği', en: 'İstanbul Nişantaşı Uni. · Tourism Guidance' } },
      { label: { tr: 'Olimpiyatlar', en: 'Olympiads' }, value: { tr: 'Matematik Olimpiyatı Altın · Bilgisayar Olimpiyatı Birincisi', en: 'Math Olympiad Gold · Computer Olympiad Winner' } },
      { label: { tr: 'Üniversite ligi', en: 'Collegiate' }, value: { tr: 'Şampiyon ve MVP (TeamNUS ’26, Singapur)', en: 'Champion & MVP (TeamNUS ’26, Singapore)' } },
      { label: { tr: 'Üyelik ve dil', en: 'Society & lang' }, value: { tr: 'Mensa International · Türkçe ve İngilizce (IELTS 9.0)', en: 'Mensa International · Turkish & English (IELTS 9.0)' } },
    ],
  },

  stats: {
    title: { tr: 'Yetenekler', en: 'Stats' },
    art: 'assets/img/bg/back4.webp',
    items: [
      {
        icon: 'cj',
        title: { tr: 'Düşük seviye ve sistemler', en: 'Low-level & systems' },
        text: {
          tr: 'C, C++, Rust, Assembly, Go, C# (.NET 10), Windows API, Source ve Source 2 motor iç yapıları, Flash AS3 (JPEXS FFDec) tersine mühendislik ve bellek okuma.',
          en: 'C, C++, Rust, Assembly, Go, C# (.NET 10), Windows API, Source and Source 2 internals, Flash AS3 (JPEXS FFDec) reverse engineering, and memory reading.',
        },
        stat: { label: { tr: 'Diller', en: 'Core' }, value: 'C / C++ / Rust' },
      },
      {
        icon: 'light',
        title: { tr: 'Yapay zeka ve bilimsel hesaplama', en: 'AI, ML & scientific computing' },
        text: {
          tr: 'Python, PyTorch, TensorFlow, scikit-learn, OpenCV ve MATLAB; ayrıca LM Studio ve ComfyUI ile yerel açık ağırlıklı LLM/VLM ve difüzyon iş akışları.',
          en: 'Python, PyTorch, TensorFlow, scikit-learn, OpenCV, and MATLAB, plus local open-weight LLM/VLM and diffusion workflows in LM Studio and ComfyUI.',
        },
        stat: { label: { tr: 'Çatı', en: 'Stack' }, value: 'Python / PyTorch' },
      },
      {
        icon: 'waypoint',
        title: { tr: 'Parçacık fiziği veri hatları', en: 'Particle physics computing' },
        text: {
          tr: 'CERN CMS işbirliğinde CMSSW, ROOT, HTCondor ve WLCG üzerinde çarpışma verisi işleme ve iz rekonstrüksiyonu.',
          en: 'Collision data pipelines and track reconstruction on CMSSW, ROOT, HTCondor, and WLCG within the CERN CMS collaboration.',
        },
        stat: { label: { tr: 'Altyapı', en: 'Grid' }, value: 'CMSSW / ROOT' },
      },
      {
        icon: 'impound',
        title: { tr: 'Web ve masaüstü uygulamaları', en: 'Web & desktop apps' },
        text: {
          tr: 'TypeScript, JavaScript, React, Next.js, TailwindCSS, Tauri, FastAPI, SQL / SQLite, HTML, CSS, Java ve Lua / Luau.',
          en: 'TypeScript, JavaScript, React, Next.js, TailwindCSS, Tauri, FastAPI, SQL / SQLite, HTML, CSS, Java, and Lua / Luau.',
        },
        stat: { label: { tr: 'Araçlar', en: 'Apps' }, value: 'Tauri / React / TS' },
      },
      {
        icon: 'truck',
        title: { tr: 'Linux ve sunucu yönetimi', en: 'Tools & infrastructure' },
        text: {
          tr: 'Bash, PowerShell, LaTeX, Linux ve sanal makineler (Ubuntu, CachyOS) ile özel oyun ve turnuva sunucusu yönetimi.',
          en: 'Bash, PowerShell, LaTeX, Linux and VMs (Ubuntu, CachyOS), and dedicated game server administration.',
        },
        stat: { label: { tr: 'Sistem', en: 'OS' }, value: 'CachyOS / Ubuntu' },
      },
      {
        icon: 'ammugun',
        title: { tr: 'Oyun içi yapay zeka', en: 'Gameplay & bot AI' },
        text: {
          tr: 'HLX projesinde (Valve / Sperasoft) bot ve düşman yapay zekası, navigasyon sistemleri ve araç hatları; Left 4 Dead 2 The Last Stand katkıları.',
          en: 'Bot and enemy AI, navigation systems, and tooling pipelines on HLX (Valve via Sperasoft), plus Left 4 Dead 2: The Last Stand fixes.',
        },
        stat: { label: { tr: 'Motorlar', en: 'Engines' }, value: 'Source / Source 2' },
      },
      {
        icon: 'race',
        title: { tr: 'Aviyonik ve telemetri', en: 'Avionics & telemetry' },
        text: {
          tr: 'Uçuş bilgisayarları, BMP-280 basınç sensörleri, GPS modülleri ve LoRa radyo alıcı-vericileriyle model roket ve CanSat prototipleri.',
          en: 'Model rocket and CanSat prototypes combining flight computers, BMP-280 barometers, GPS modules, and LoRa radio transceivers.',
        },
        stat: { label: { tr: 'Donanım', en: 'Sensors' }, value: 'BMP-280 / LoRa' },
      },
      {
        icon: 'gangg',
        title: { tr: 'Profesyonel Counter-Strike', en: 'Competitive Counter-Strike' },
        text: {
          tr: 'Astralis Talent, NAVI Junior, MOUZ NXT, Sangal, Istanbul Wildcats, SuperMassive ve Blood&Tears’ta IGL / AWP; Aurora Gaming’de analist.',
          en: 'IGL / AWP for Astralis Talent, NAVI Junior, MOUZ NXT, Sangal, Istanbul Wildcats, SuperMassive, and Blood&Tears; analyst at Aurora Gaming.',
        },
        stat: { label: { tr: 'Dönem', en: 'Years' }, value: '2022–2025' },
      },
      {
        icon: 'gym',
        title: { tr: 'Akademik ve olimpiyatlar', en: 'Academics & olympiads' },
        text: {
          tr: 'NUS 1. sınıf 5.00 GPA, 2x Dean’s List ve Scholar; Matematik Olimpiyatı Altın, Bilgisayar Olimpiyatı Birinciliği, TeamNUS ’26 Şampiyonu ve MVP.',
          en: 'NUS Year 1 5.00 GPA, 2x Dean’s List & Scholar; Math Olympiad Gold, Computer Olympiad Winner, TeamNUS ’26 Champion & MVP.',
        },
        stat: { label: { tr: 'Ortalama', en: 'Y1 GPA' }, value: '5.00 / 5.00' },
      },
      {
        icon: 'tshirt',
        title: { tr: 'Konuşulan diller', en: 'Spoken languages' },
        text: {
          tr: 'Türkçe (ana dil), İngilizce (ana dil, IELTS 9.0), Mandarin Çincesi (temel), Japonca (Kana / temel), İspanyolca (temel) ve Malayca (başlangıç).',
          en: 'Turkish (native), English (native, IELTS 9.0), Mandarin Chinese (basic), Japanese (Kana / basic), Spanish (basic), and Malay (beginner).',
        },
        stat: { label: { tr: 'İngilizce', en: 'IELTS' }, value: '9.0 / 9.0' },
      },
      {
        icon: 'datedisco',
        title: { tr: 'Medya ve müzik', en: 'Media & music' },
        text: {
          tr: 'Frieren, Berserk, Vagabond, Mushoku Tensei, Hunter x Hunter, Gundam: IBO; Galneryus, Ado, Dimmu Borgir ve Goreshit.',
          en: 'Frieren, Berserk, Vagabond, Mushoku Tensei, Hunter x Hunter, Gundam: IBO; Galneryus, Ado, Dimmu Borgir, and Goreshit.',
        },
        stat: { label: { tr: 'Web', en: 'Web style' }, value: 'Web 1.0 / 2.0' },
      },
      {
        icon: 'bigsmoke',
        title: { tr: 'Spor, satranç ve felsefe', en: 'Sports, chess & philosophy' },
        text: {
          tr: 'Real Madrid, Galatasaray, F1 ve MotoGP; Freestyle Chess (Chess960, 1. d4 / 2. b3); Stoacılık (Memento Mori, Amor Fati).',
          en: 'Real Madrid, Galatasaray, F1, and MotoGP; Freestyle Chess (Chess960, 1. d4 / 2. b3); Stoicism (Memento Mori, Amor Fati).',
        },
        stat: { label: { tr: 'Satranç', en: 'Chess' }, value: 'Chess960 / 1. d4' },
      },
    ],
  },

  downloads: {
    title: { tr: 'Profil', en: 'Profile' },
    art: 'assets/img/bg/back3.webp',
    forYou: { tr: 'Birincil', en: 'Primary' },
    version: { tr: 'Yaş', en: 'Age' },
    size: { tr: 'Konum', en: 'Base' },
    date: { tr: 'Okul', en: 'School' },
    file: { tr: 'Mahlas', en: 'Handle' },
    hash: { tr: 'Kullanılan mahlaslar', en: 'Online aliases' },
    units: { mb: { tr: 'MB', en: 'MB' }, gb: { tr: 'GB', en: 'GB' } },
    needs: { tr: 'Özet bilgiler', en: 'Quick summary' },
    allReleases: { tr: 'X / Twitter (@thinkfastcs)', en: 'X / Twitter (@thinkfastcs)' },
    sameVersion: {
      tr: 'Arayüz ve sesler Akbar Karimov (@Karimov-Akbar) tarafından yapılan SA:COOP sitesinden uyarlanmıştır.',
      en: 'Layout and audio adapted from the SA:COOP site by Akbar Karimov (@Karimov-Akbar).',
    },
    banner: {
      title: { tr: 'Görev tamamlandı!', en: 'Mission passed!' },
      text: { tr: 'Sayfa yeni sekmede açıldı', en: 'Opened in a new tab' },
      respect: { tr: 'Saygı +', en: 'Respect +' },
    },
    items: [
      {
        id: 'pc',
        title: { tr: 'Yağız Efe Yıldırım · GitHub', en: 'Yağız Efe Yıldırım · GitHub' },
        button: { tr: 'GitHub profilini aç', en: 'Open GitHub profile' },
        version: '19',
        size: { tr: 'İstanbul / Singapur', en: 'İstanbul / Singapore' },
        date: 'NUS · BComp AI',
        file: 'thinkfastdev',
        url: GITHUB_URL,
        sha256: 'thinkfast · thinkfastdev · thinkAI',
        releases: TWITTER_URL,
        mirror: {
          label: { tr: 'Kişisel site (thinkfast.nekoweb.org)', en: 'Personal site (thinkfast.nekoweb.org)' },
          url: NEKOWEB_URL,
        },
        requirements: [
          {
            tr: 'NUS Yapay Zeka (BComp) ve Nükleer & Parçacık Fiziği yandalı (2. sınıf, 5.00 1. sınıf GPA)',
            en: 'NUS BComp in Artificial Intelligence with a minor in Nuclear & Particle Physics (Year 2, 5.00 Y1 GPA)',
          },
          {
            tr: 'CERN (CMS), Valve (Sperasoft üzerinden, HLX), DeepMind ve Rockstar Games (GTA VI QA) deneyimi',
            en: 'Experience across CERN (CMS), Valve (via Sperasoft, HLX), DeepMind, and Rockstar Games (GTA VI QA)',
          },
          {
            tr: 'Eski profesyonel Counter-Strike oyuncusu (IGL / AWP, 2022–2025) ve Aurora Gaming analisti (2025)',
            en: 'Former pro Counter-Strike player (IGL / AWP, 2022–2025) and Aurora Gaming analyst (2025)',
          },
          {
            tr: 'Mensa International üyesi; Türkçe ve İngilizce ana dil (IELTS 9.0)',
            en: 'Member of Mensa International; native bilingual in Turkish and English (IELTS 9.0)',
          },
        ],
      },
      {
        id: 'android',
        title: { tr: 'thinkfast web · Nekoweb', en: 'thinkfast web · Nekoweb' },
        button: { tr: 'Nekoweb sitesini aç', en: 'Open Nekoweb homepage' },
        version: 'Web 1.0',
        size: { tr: 'Nekoweb', en: 'Nekoweb' },
        date: 'thinkfast.nekoweb.org',
        file: 'thinkfast',
        url: NEKOWEB_URL,
        sha256: 'https://thinkfast.nekoweb.org/',
        releases: TWITTER_URL,
        mirror: {
          label: { tr: 'GitHub (@thinkfastdev)', en: 'GitHub (@thinkfastdev)' },
          url: GITHUB_URL,
        },
        requirements: [
          {
            tr: 'Erken 2000’ler Japon Web 1.0/2.0 estetiğiyle hazırlanmış kişisel ana sayfa',
            en: 'Personal homepage built around early-2000s Japanese Web 1.0/2.0 aesthetics',
          },
          {
            tr: 'Yazılar ve notlar (Silikon Vadisi’nin kapalı yapay zeka mimarilerini eleştiren `Beyond the Black Box` dahil)',
            en: 'Essays and notes, including `Beyond the Black Box` on proprietary Silicon Valley AI architectures',
          },
        ],
      },
    ],
  },

  install: {
    title: { tr: 'Teknoloji', en: 'Stack' },
    art: 'assets/img/bg/back6.webp',
    platform: { tr: 'Bölüm', en: 'Section' },
    tabs: {
      pc: {
        label: { tr: 'Teknik beceriler', en: 'Technical skills' },
        steps: [
          {
            tr: '**Düşük Seviye ve Sistemler:** `C`, `C++`, `Rust`, `Assembly`, `Go`, `C# (.NET 10)`, `Windows API`, `Source` / `Source 2` iç yapıları, tersine mühendislik (`Flash AS3` / `JPEXS FFDec`, bellek okuma).',
            en: '**Low-Level & Systems:** `C`, `C++`, `Rust`, `Assembly`, `Go`, `C# (.NET 10)`, `Windows API`, `Source` / `Source 2` internals, reverse engineering (`Flash AS3` / `JPEXS FFDec`, memory reading).',
          },
          {
            tr: '**Yapay Zeka, ML ve Bilimsel Hesaplama:** `Python`, `PyTorch`, `TensorFlow`, `scikit-learn`, `OpenCV`, `MATLAB`, `ROOT`, `CMSSW`, `HTCondor`, `WLCG`, yerel LLM/VLM ve difüzyon (`LM Studio`, `ComfyUI`).',
            en: '**AI, ML & Scientific Computing:** `Python`, `PyTorch`, `TensorFlow`, `scikit-learn`, `OpenCV`, `MATLAB`, `ROOT`, `CMSSW`, `HTCondor`, `WLCG`, local LLM/VLM and diffusion (`LM Studio`, `ComfyUI`).',
          },
          {
            tr: '**Web ve Masaüstü:** `TypeScript`, `JavaScript`, `React`, `Next.js`, `TailwindCSS`, `Tauri`, `FastAPI`, `SQL` / `SQLite`, `HTML`, `CSS`, `Java`, `Lua` / `Luau`.',
            en: '**Web & Desktop Apps:** `TypeScript`, `JavaScript`, `React`, `Next.js`, `TailwindCSS`, `Tauri`, `FastAPI`, `SQL` / `SQLite`, `HTML`, `CSS`, `Java`, `Lua` / `Luau`.',
          },
          {
            tr: '**Araçlar ve Altyapı:** `Bash`, `PowerShell`, `LaTeX`, Linux ve sanal makineler (`Ubuntu`, `CachyOS`), özel oyun sunucusu yönetimi.',
            en: '**Tools & Infrastructure:** `Bash`, `PowerShell`, `LaTeX`, Linux/VMs (`Ubuntu`, `CachyOS`), dedicated game server administration.',
          },
          {
            tr: '**Diller:** Türkçe (ana dil), İngilizce (ana dil, `IELTS 9.0`), Mandarin Çincesi (temel), Japonca (Kana / temel), İspanyolca (temel), Malayca (başlangıç).',
            en: '**Languages:** Turkish (native), English (native, `IELTS 9.0`), Mandarin Chinese (basic), Japanese (Kana / basic), Spanish (basic), Malay (beginner).',
          },
        ],
        notes: [
          {
            tr: 'Matematik Olimpiyatı Altın Madalyası, Bilgisayar Olimpiyatı Birinciliği ve TeamNUS ’26 Üniversitelerarası Bilgisayar Yarışması Şampiyonu & MVP.',
            en: 'Mathematics Olympiad Gold Medalist, Computer Olympiad Winner, and Collegiate Computing Competition Champion & MVP (TeamNUS ’26, Singapore).',
          },
        ],
      },
      android: {
        label: { tr: 'İlgi alanları', en: 'Interests' },
        steps: [
          {
            tr: '**Sistem ve Tasarım:** Düşük seviyeli optimizasyon, tersine mühendislik, açık ağırlıklı yerel yapay zeka modelleri, minimalist monokrom arayüzler ve erken 2000’ler Japon Web 1.0/2.0 estetiği.',
            en: '**Systems & Design:** Low-level optimization, reverse engineering, open-weight local AI inference, minimalist monochrome UI, and early-2000s Japanese Web 1.0/2.0 aesthetics.',
          },
          {
            tr: '**Oyun ve Espor:** Counter-Strike (rekabetçi oyun, sunucu mimarisi, turnuva organizasyonu), strateji (`EU4`, `CK3`, `HOI4`), aksiyon/RPG (`Sekiro`, `Baldur’s Gate 3`, `Red Dead Redemption 2`, `Half-Life`) ve modlu `Minecraft`.',
            en: '**Gaming & Esports:** Counter-Strike (competitive play, server architecture, tournament organizing), grand strategy (`EU4`, `CK3`, `HOI4`), action/RPGs (`Sekiro`, `Baldur’s Gate 3`, `Red Dead Redemption 2`, `Half-Life`), and modded `Minecraft`.',
          },
          {
            tr: '**Spor ve Satranç:** Futbol (Real Madrid, Galatasaray, Premier League, Şampiyonlar Ligi), Formula 1, MotoGP ve Freestyle Chess (Chess960; hipermodern `1. d4` / `2. b3` varyantları).',
            en: '**Sports & Chess:** Football (Real Madrid, Galatasaray, Premier League, Champions League), Formula 1, MotoGP, and Freestyle Chess (Chess960; hypermodern `1. d4` / `2. b3` lines).',
          },
          {
            tr: '**Medya, Müzik ve Felsefe:** Anime ve manga (Frieren, Berserk, Vagabond, Mushoku Tensei, Hunter x Hunter, Gundam: Iron-Blooded Orphans); Japon rock/metal, senfonik black metal ve breakcore (Galneryus, Ado, Dimmu Borgir, Goreshit); Stoacılık (Memento Mori, Amor Fati).',
            en: '**Media, Music & Philosophy:** Anime and manga (Frieren, Berserk, Vagabond, Mushoku Tensei, Hunter x Hunter, Gundam: Iron-Blooded Orphans); Japanese rock/metal, symphonic black metal, and breakcore (Galneryus, Ado, Dimmu Borgir, Goreshit); Stoicism (Memento Mori, Amor Fati).',
          },
        ],
        notes: [],
      },
    },
  },

  faq: {
    title: { tr: 'Projeler', en: 'Projects' },
    art: 'assets/img/bg/back4.webp',
    platform: { tr: 'Kategori', en: 'Category' },
    names: {
      pc: { tr: 'Sistem, fizik ve oyun', en: 'Systems, physics & games' },
      android: { tr: 'Sunucu, web ve yazılar', en: 'Servers, web & writing' },
    },
    items: {
      pc: [
        {
          q: { tr: 'cms-hlt-track-bench', en: 'cms-hlt-track-bench' },
          a: {
            tr: 'Yüksek verimli parçacık fiziği iş akışları için C++ ile geliştirilen Yüksek Seviye Tetikleyici (HLT) iz rekonstrüksiyon kıyaslama aracı (`SoATrackHitSet`).',
            en: 'C++ High-Level Trigger (HLT) track reconstruction benchmark (`SoATrackHitSet`) developed for high-throughput particle physics computing workflows.',
          },
        },
        {
          q: { tr: 'CS2 Match Report Generator', en: 'CS2 Match Report Generator' },
          a: {
            tr: 'Yapılandırılmış Counter-Strike 2 maç raporları üretmek için `Tauri`, `React` ve `TypeScript` ile yazılmış bağımsız Windows masaüstü uygulaması.',
            en: 'Standalone Windows desktop application built with `Tauri`, `React`, and `TypeScript` for generating structured Counter-Strike 2 match reports.',
          },
        },
        {
          q: { tr: 'CounterStrikeSharp eklenti paketi', en: 'CounterStrikeSharp plugin suite' },
          a: {
            tr: 'Turnuva ve PUG ligi altyapısıyla birlikte çalışan özel `C#` / `.NET 10` sunucu eklentileri (`thinkfastMovementUnlocker`, Simple Ranks, RockTheVote, MatchZy entegrasyonları).',
            en: 'Custom `C#` / `.NET 10` server plugins (`thinkfastMovementUnlocker`, Simple Ranks, RockTheVote, MatchZy integrations) alongside tournament and PUG league infrastructure.',
          },
        },
        {
          q: { tr: 'Atlas Aerospace aviyonik prototipleri', en: 'Atlas Aerospace avionics' },
          a: {
            tr: 'Uçuş bilgisayarları, `BMP-280` barometrik sensörler, `GPS` modülleri ve `LoRa` telemetri alıcı-vericilerini birleştiren model roket ve CanSat aviyonik prototipleri.',
            en: 'Model rocket and CanSat avionics prototypes integrating flight computers, `BMP-280` barometric sensors, `GPS` modules, and `LoRa` telemetry transceivers.',
          },
        },
        {
          q: { tr: 'Left 4 Dead 2 — The Last Stand Update', en: 'Left 4 Dead 2 — The Last Stand Update' },
          a: {
            tr: 'Bot davranışları ve AI Director hata düzeltmeleri ile test süreçlerinde topluluk güncellemesi katkıcısı.',
            en: 'Community update contributor for bot and Director AI bug fixes and testing.',
          },
        },
      ],
      android: [
        {
          q: { tr: 'Stick Run özel sunucusu ve modernizasyonu', en: 'Stick Run private server & modernization' },
          a: {
            tr: 'Tersine mühendislik uygulanmış `Flash ActionScript 3` istemcisi, özel `Python` TCP/HTTP sunucusu, `SQLite` veritabanı ve web yönetim paneli.',
            en: 'Reverse-engineered `Flash ActionScript 3` client paired with a custom `Python` TCP/HTTP server, `SQLite` backend, and web admin panel.',
          },
        },
        {
          q: { tr: 'thinkfast web (Nekoweb)', en: 'thinkfast web (Nekoweb)' },
          a: {
            tr: 'Nekoweb üzerinde barındırılan, erken 2000’ler Web 1.0/2.0 tarzında kişisel ana sayfa (`thinkfast.nekoweb.org`).',
            en: 'Nostalgic early-2000s Web 1.0/2.0 personal homepage built and hosted on Nekoweb (`thinkfast.nekoweb.org`).',
          },
        },
        {
          q: { tr: '“Beyond the Black Box”', en: '“Beyond the Black Box”' },
          a: {
            tr: 'Silikon Vadisi’nin kapalı yapay zeka mimarilerini eleştiren İngilizce köşe yazısı / deneme.',
            en: 'English op-ed essay critiquing proprietary Silicon Valley AI architectures.',
          },
        },
      ],
    },
  },

  community: {
    title: { tr: 'Bağlantılar', en: 'Links' },
    art: 'assets/img/bg/back7.webp',
    items: [
      {
        icon: 'web.svg',
        title: 'thinkfast.nekoweb.org',
        text: { tr: 'Erken 2000’ler Web 1.0/2.0 kişisel ana sayfa', en: 'Early-2000s Web 1.0/2.0 personal homepage on Nekoweb' },
        url: NEKOWEB_URL,
      },
      {
        icon: 'github.svg',
        title: 'GitHub · thinkfastdev',
        text: { tr: 'Kaynak kodları, kıyaslama araçları ve projeler', en: 'Repositories, benchmarks, and server plugins' },
        url: GITHUB_URL,
      },
      {
        icon: 'x.svg',
        title: 'X / Twitter · @thinkfastcs',
        text: { tr: 'Kişisel hesap', en: 'Personal account' },
        url: TWITTER_URL,
      },
      {
        icon: 'web.svg',
        title: { tr: 'Orijinal site · SA:COOP Landing', en: 'Original site · SA:COOP Landing' },
        text: {
          tr: 'Akbar Karimov (@Karimov-Akbar) tarafından yapılan orijinal SA:COOP sitesi',
          en: 'The original SA:COOP landing page created by Akbar Karimov (@Karimov-Akbar)',
        },
        url: ORIG_SITE_URL,
      },
      {
        icon: 'github.svg',
        title: 'Karimov-Akbar/sa-coop-landing',
        text: {
          tr: 'Bu sitenin uyarlandığı orijinal kaynak deposu',
          en: 'Source repository of the original site by Akbar Karimov',
        },
        url: ORIG_REPO_URL,
      },
    ],
  },

  changelog: {
    title: { tr: 'Deneyim', en: 'Experience' },
    art: 'assets/img/bg/back2.webp',
    shown: 8,
    details: { tr: 'GitHub profili', en: 'GitHub profile' },
    platform: { tr: 'Alan', en: 'Track' },
    names: {
      pc: { tr: 'Mühendislik ve araştırma', en: 'Engineering & research' },
      android: { tr: 'Espor, yazarlık ve medya', en: 'Esports, writing & media' },
    },
    items: {
      pc: [
        {
          version: 'CERN (CMS Collaboration)',
          date: { tr: 'Hibrit Araştırma Stajyeri', en: 'Hybrid Research Intern' },
          url: '',
          note: {
            tr: 'İstanbul Nişantaşı Üniversitesi aracılığıyla CMS İşbirliği bünyesinde.',
            en: 'Within the CMS Collaboration via İstanbul Nişantaşı Üniversitesi.',
          },
          items: {
            tr: [
              '`CMSSW`, `HTCondor`, `WLCG` ve `ROOT` üzerinde hesaplama sistemleri ve veri hatları',
              'Parçacık çarpışma verisi rekonstrüksiyonu ve makine öğrenmesi iş akışları',
            ],
            en: [
              'Computing systems and distributed data pipelines using `CMSSW`, `HTCondor`, `WLCG`, and `ROOT`',
              'Machine learning and collision event data reconstruction workflows',
            ],
          },
        },
        {
          version: 'Valve (via Sperasoft)',
          date: { tr: 'Oynanış ve YZ Mühendisi', en: 'Gameplay Systems & AI' },
          url: '',
          note: {
            tr: 'HLX projesi üzerinde sözleşmeli mühendis.',
            en: 'Contractor engineer on the HLX project.',
          },
          items: {
            tr: ['Bot ve düşman yapay zekası geliştirme', 'Navigasyon sistemleri ve şirket içi araç hatları'],
            en: ['Bot and enemy AI behavior systems', 'Navigation systems and internal tooling pipelines'],
          },
        },
        {
          version: 'DeepMind',
          date: { tr: 'Yapay Zeka Stajyeri', en: 'AI Intern' },
          url: '',
          items: {
            tr: ['Büyük dil modeli (LLM) geliştirme süreçlerine katkı'],
            en: ['Contributed to large language model development'],
          },
        },
        {
          version: 'Rockstar Games',
          date: { tr: 'Dış Kaynak QA', en: 'Outsource QA' },
          url: '',
          items: {
            tr: ['Grand Theft Auto VI için dış kaynak kalite kontrol (QA) ve oynanış test katkısı'],
            en: ['Outsource QA and playtesting contributor for Grand Theft Auto VI'],
          },
        },
        {
          version: 'Team Aetheria',
          date: { tr: 'Eski Yapay Zeka Lideri', en: 'Former AI Lead' },
          url: '',
          items: {
            tr: ['Ekibin yapay zeka geliştirme çalışmalarına liderlik'],
            en: ['Former AI Lead'],
          },
        },
      ],
      android: [
        {
          version: 'Counter-Strike (2022–2025)',
          date: { tr: 'IGL / AWP ve Analist', en: 'Pro Player & Analyst' },
          url: '',
          items: {
            tr: [
              'Astralis Talent, NAVI Junior, MOUZ NXT, Sangal, Istanbul Wildcats, SuperMassive ve Blood&Tears takımlarında profesyonel oyuncu (IGL / AWP)',
              '2025 yılında Aurora Gaming kadrosunda analist',
            ],
            en: [
              'Professional player (IGL / AWP) for Astralis Talent, NAVI Junior, MOUZ NXT, Sangal, Istanbul Wildcats, SuperMassive, and Blood&Tears',
              'Analyst for Aurora Gaming (2025)',
            ],
          },
        },
        {
          version: 'Yeşil Evren',
          date: { tr: 'Eski Başyazar', en: 'Former Writing Team Lead' },
          url: '',
          items: {
            tr: ['Yazar ekibi liderliği (Başyazar); derin teknoloji ve sistem mimarileri üzerine makaleler'],
            en: ['Former Writing Team Lead (Başyazar), authoring articles on deep technology and system architectures'],
          },
        },
        {
          version: 'HBO & Bağımsız',
          date: { tr: 'Yerelleştirme Uzmanı (6 ay)', en: 'Localization Specialist (6 mo)' },
          url: '',
          items: {
            tr: [
              'HBO bünyesinde 6 ay uzaktan yerelleştirme uzmanlığı',
              'Dizi ve anime projelerinde bağımsız altyazı ve çeviri çalışmaları',
            ],
            en: [
              'Remote Localization Specialist at HBO (6 months)',
              'Independent subtitle and localization work across TV series and anime',
            ],
          },
        },
      ],
    },
  },

  footer: {
    disclaimer: {
      tr: 'Kişisel web sitesi. Rockstar Games ve Take-Two Interactive ile bağlantılı değildir. Grand Theft Auto ve San Andreas ilgili sahiplerinin ticari markalarıdır.',
      en: 'Personal website. Not affiliated with Rockstar Games or Take-Two Interactive. Grand Theft Auto and San Andreas are trademarks of their respective owners.',
    },
    copyright: '© 2026 Yağız Efe Yıldırım (thinkfastdev)',
    license: { tr: 'MIT Lisansı', en: 'MIT License' },
    licenseUrl: `${REPO_URL}/blob/main/LICENSE`,
    credits: {
      tr: 'Site tasarımı, menü kodu ve ses kurgusu Akbar Karimov (@Karimov-Akbar) tarafından yapılan SA:COOP sitesinden uyarlanmıştır.',
      en: 'Site design, menu code and sound setup adapted from the SA:COOP landing page by Akbar Karimov (@Karimov-Akbar).',
    },
    creditsUrl: ORIG_REPO_URL,
    testers: {
      title: { tr: 'Orijinal site yapımcısı:', en: 'Original site maker:' },
      people: [
        { name: '@Karimov-Akbar', url: 'https://github.com/Karimov-Akbar' },
        { name: 'SA:COOP Landing', url: ORIG_SITE_URL },
        { name: 'SA:COOP', url: 'https://github.com/Karimov-Akbar/sa-coop' },
      ],
    },
    siteVersion: { tr: 'Site sürümü', en: 'Site version' },
  },

  settings: {
    title: { tr: 'Ayarlar', en: 'Options' },
    art: 'assets/img/bg/back5.webp',
    sound: { tr: 'Sesler', en: 'SFX' },
    volume: { tr: 'Ses düzeyi', en: 'Volume' },
    language: { tr: 'Dil', en: 'Language' },
    on: { tr: 'Açık', en: 'On' },
    off: { tr: 'Kapalı', en: 'Off' },
    languages: { tr: 'Türkçe', en: 'English' },
  },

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
