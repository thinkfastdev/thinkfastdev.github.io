import { makeProjectThumb } from './art.js';

export const PROJECTS = [
  {
    id: 'cms-hlt-track-bench',
    category: 'systems',
    code: 'C++20 · HLT · SOA',
    title: 'cms-hlt-track-bench',
    thumb: makeProjectThumb('C++ · CERN HLT', 'cms-hlt-track-bench', 'SoATrackHitSet Reconstruction Benchmark', '#accbf1'),
    en: {
      subtitle: 'High-Level Trigger Particle Track Reconstruction Benchmark',
      summary:
        'C++ High-Level Trigger (HLT) track reconstruction benchmark (SoATrackHitSet) engineered for high-throughput particle physics computing workflows.',
      details: [
        'Designed around Structure-of-Arrays (SoA) memory layouts (SoATrackHitSet) to maximize SIMD vectorization and cache-line utilization.',
        'Models real-time hit clustering and track fitting workloads inspired by CMS detector trigger pipelines.',
        'Benchmarks memory bandwidth, throughput scaling, and latency determinism on modern multi-core Linux nodes.',
      ],
      stack: ['C++', 'SoA Memory Layout', 'CMSSW Concepts', 'ROOT', 'Linux'],
      link: 'https://github.com/thinkfastdev',
      linkLabel: 'View GitHub (@thinkfastdev)',
    },
    tr: {
      subtitle: 'Yüksek Seviye Tetikleyici (HLT) İz Rekonstrüksiyon Kıyaslaması',
      summary:
        'Yüksek verimli parçacık fiziği hesaplama iş akışları için geliştirilen C++ Yüksek Seviye Tetikleyici (HLT) iz rekonstrüksiyon kıyaslama aracı (SoATrackHitSet).',
      details: [
        'SIMD vektörleştirmesini ve önbellek (cache-line) verimliliğini en üst düzeye çıkarmak için Structure-of-Arrays (SoA) bellek düzeniyle (SoATrackHitSet) tasarlandı.',
        'CMS dedektör tetikleme hatlarından esinlenen gerçek zamanlı vuruş kümeleme ve iz uydurma iş yüklerini modeller.',
        'Modern çok çekirdekli Linux sistemlerde bellek bant genişliği ve gecikme kararlılığını ölçer.',
      ],
      stack: ['C++', 'SoA Bellek Düzeni', 'CMSSW', 'ROOT', 'Linux'],
      link: 'https://github.com/thinkfastdev',
      linkLabel: 'GitHub Profilini Aç (@thinkfastdev)',
    },
  },
  {
    id: 'cs2-match-report',
    category: 'games',
    code: 'TAURI · REACT · TS',
    title: 'CS2 Match Report Generator',
    thumb: makeProjectThumb('TAURI · TYPESCRIPT', 'CS2 Match Report', 'Standalone Tactical Desktop Suite', '#f3b562'),
    en: {
      subtitle: 'Standalone Windows Desktop App for Structured CS2 Reports',
      summary:
        'Standalone Windows desktop application built with Tauri, React, and TypeScript for generating structured Counter-Strike 2 match reports.',
      details: [
        'Combines a lightweight Rust/Tauri native shell with a responsive React + TypeScript analytical interface.',
        'Automates vetoes, map-by-map scorelines, player ADR/KAST/rating breakdowns, and exportable post-match summaries for analysts and IGLs.',
        'Built from firsthand tier-2/academy pro play and Aurora Gaming analyst workflows.',
      ],
      stack: ['Tauri', 'Rust', 'React', 'TypeScript', 'TailwindCSS'],
      link: 'https://github.com/thinkfastdev',
      linkLabel: 'View GitHub (@thinkfastdev)',
    },
    tr: {
      subtitle: 'Yapılandırılmış CS2 Maç Raporları İçin Masaüstü Uygulaması',
      summary:
        'Yapılandırılmış Counter-Strike 2 maç raporları oluşturmak üzere Tauri, React ve TypeScript ile geliştirilmiş bağımsız Windows masaüstü uygulaması.',
      details: [
        'Hafif Rust/Tauri yerel kabuğunu hızlı bir React + TypeScript analiz arayüzüyle birleştirir.',
        'Harita vetolarını, skor kırılımlarını, oyuncu istatistiklerini ve maç sonu özetlerini analistler ve IGL’ler için otomatikleştirir.',
        'Profesyonel oyunculuk ve Aurora Gaming analistlik deneyimindeki gerçek ihtiyaçlardan doğmuştur.',
      ],
      stack: ['Tauri', 'Rust', 'React', 'TypeScript', 'TailwindCSS'],
      link: 'https://github.com/thinkfastdev',
      linkLabel: 'GitHub Profilini Aç (@thinkfastdev)',
    },
  },
  {
    id: 'cssharp-suite',
    category: 'games',
    code: 'C# · .NET 10 · SOURCE 2',
    title: 'CounterStrikeSharp Plugin Suite',
    thumb: makeProjectThumb('C# · .NET 10', 'CSSharp Plugin Suite', 'MovementUnlocker · MatchZy · PUG Infra', '#accbf1'),
    en: {
      subtitle: 'Custom C#/.NET 10 Server Plugins & Tournament Infrastructure',
      summary:
        'Custom C#/.NET 10 server plugins (thinkfastMovementUnlocker, Simple Ranks, RockTheVote, MatchZy integrations) alongside tournament and PUG league infrastructure.',
      details: [
        'Hooks directly into Source 2 dedicated server internals via CounterStrikeSharp and .NET 10.',
        'Includes thinkfastMovementUnlocker, Simple Ranks, RockTheVote, and automated MatchZy tournament orchestration.',
        'Powers low-latency competitive PUG leagues and custom scrimmage environments.',
      ],
      stack: ['C#', '.NET 10', 'Source 2 Internals', 'CounterStrikeSharp', 'Linux Dedicated Servers'],
      link: 'https://github.com/thinkfastdev',
      linkLabel: 'View GitHub (@thinkfastdev)',
    },
    tr: {
      subtitle: 'Özel C#/.NET 10 Sunucu Eklentileri ve Turnuva Altyapısı',
      summary:
        'Turnuva ve PUG ligi altyapısıyla birlikte geliştirilen özel C#/.NET 10 sunucu eklentileri (thinkfastMovementUnlocker, Simple Ranks, RockTheVote, MatchZy entegrasyonları).',
      details: [
        'CounterStrikeSharp ve .NET 10 üzerinden doğrudan Source 2 sunucu iç yapılarına bağlanır.',
        'thinkfastMovementUnlocker, Simple Ranks, RockTheVote ve otomatik MatchZy turnuva yönetimini içerir.',
        'Düşük gecikmeli rekabetçi PUG liglerine ve antrenman sunucularına güç verir.',
      ],
      stack: ['C#', '.NET 10', 'Source 2', 'CounterStrikeSharp', 'Linux Sunucu Yönetimi'],
      link: 'https://github.com/thinkfastdev',
      linkLabel: 'GitHub Profilini Aç (@thinkfastdev)',
    },
  },
  {
    id: 'stick-run-server',
    category: 'systems',
    code: 'AS3 RE · PYTHON · SQLITE',
    title: 'Stick Run Private Server & Modernization',
    thumb: makeProjectThumb('REVERSE ENG · PYTHON', 'Stick Run Revival', 'AS3 Client RE + Custom TCP/HTTP Backend', '#f3b562'),
    en: {
      subtitle: 'Reverse-Engineered Flash AS3 Client & Custom Python Backend',
      summary:
        'Reverse-engineered Flash ActionScript 3 client paired with a custom Python TCP/HTTP server, SQLite backend, and web admin panel.',
      details: [
        'Decompiled and analyzed legacy Flash ActionScript 3 packet structures and state machines using JPEXS FFDec.',
        'Reimplemented multiplayer room sync, inventory persistence, and authentication over a custom Python TCP/HTTP server.',
        'Backed by SQLite storage and a browser-based live moderation & telemetry admin dashboard.',
      ],
      stack: ['Reverse Engineering', 'ActionScript 3', 'JPEXS FFDec', 'Python', 'TCP/HTTP', 'SQLite'],
      link: 'https://github.com/thinkfastdev',
      linkLabel: 'View GitHub (@thinkfastdev)',
    },
    tr: {
      subtitle: 'Tersine Mühendislik Flash AS3 İstemcisi ve Özel Python Sunucusu',
      summary:
        'Özel bir Python TCP/HTTP sunucusu, SQLite veritabanı ve web yönetim paneliyle eşleştirilmiş, tersine mühendislik uygulanmış Flash ActionScript 3 istemcisi.',
      details: [
        'JPEXS FFDec kullanılarak eski Flash ActionScript 3 paket protokolleri ve durum makineleri analiz edildi.',
        'Çok oyunculu oda senkronizasyonu, envanter kaydı ve kimlik doğrulama sıfırdan Python TCP/HTTP sunucusuyla yazıldı.',
        'SQLite arka ucu ve tarayıcı tabanlı canlı yönetim paneliyle tamamlandı.',
      ],
      stack: ['Tersine Mühendislik', 'ActionScript 3', 'JPEXS FFDec', 'Python', 'SQLite'],
      link: 'https://github.com/thinkfastdev',
      linkLabel: 'GitHub Profilini Aç (@thinkfastdev)',
    },
  },
  {
    id: 'atlas-aerospace',
    category: 'systems',
    code: 'AVIONICS · LORA · C/C++',
    title: 'Atlas Aerospace Avionics',
    thumb: makeProjectThumb('EMBEDDED · LORA · GPS', 'Atlas Aerospace', 'Model Rocket & CanSat Flight Computers', '#accbf1'),
    en: {
      subtitle: 'Model Rocket & CanSat Flight Computers and Telemetry',
      summary:
        'Model rocket and CanSat avionics prototypes integrating flight computers, BMP-280 barometric sensors, GPS modules, and LoRa telemetry transceivers.',
      details: [
        'Integrates BMP-280 barometric altimetry, GNSS/GPS positioning, and long-range LoRa radio transceivers.',
        'Implements real-time sensor filtering, apogee detection logic, and ground-station packet framing.',
        'Developed alongside student aerospace & astronomy initiatives.',
      ],
      stack: ['Embedded C/C++', 'Flight Computers', 'BMP-280', 'GPS', 'LoRa Telemetry'],
      link: 'https://github.com/thinkfastdev',
      linkLabel: 'View GitHub (@thinkfastdev)',
    },
    tr: {
      subtitle: 'Model Roket & CanSat Uçuş Bilgisayarları ve Telemetri',
      summary:
        'Uçuş bilgisayarları, BMP-280 barometrik sensörler, GPS modülleri ve LoRa telemetri alıcı-vericilerini birleştiren model roket ve CanSat aviyonik prototipleri.',
      details: [
        'BMP-280 barometrik irtifa ölçümü, GPS konumlandırma ve uzun menzilli LoRa radyo telemetrisini entegre eder.',
        'Gerçek zamanlı sensör filtreleme, tepe noktası (apogee) tespiti ve yer istasyonu veri paketlemeyi içerir.',
        'Öğrenci uzay ve astronomi çalışmalarıyla paralel olarak geliştirildi.',
      ],
      stack: ['Gömülü C/C++', 'Uçuş Bilgisayarı', 'BMP-280', 'GPS', 'LoRa Telemetri'],
      link: 'https://github.com/thinkfastdev',
      linkLabel: 'GitHub Profilini Aç (@thinkfastdev)',
    },
  },
  {
    id: 'l4d2-last-stand',
    category: 'games',
    code: 'SOURCE ENGINE · AI',
    title: 'Left 4 Dead 2 — The Last Stand Update',
    thumb: makeProjectThumb('SOURCE ENGINE · AI', 'L4D2: The Last Stand', 'Bot & Director AI Fixes & Testing', '#f3b562'),
    en: {
      subtitle: 'Official Community Update Contributor — Bot & Director AI',
      summary:
        'Community update contributor for Left 4 Dead 2: The Last Stand Update, focusing on survivor/infected bot behavior and AI Director bug fixes and testing.',
      details: [
        'Diagnosed pathfinding edge cases, navmesh regressions, and AI Director pacing bugs in Valve’s Source engine.',
        'Collaborated on verification and QA passes shipped to millions of Left 4 Dead 2 players on Steam.',
      ],
      stack: ['Source Engine', 'Bot AI', 'AI Director', 'Navigation Meshes', 'QA & Debugging'],
      link: 'https://github.com/thinkfastdev',
      linkLabel: 'View GitHub (@thinkfastdev)',
    },
    tr: {
      subtitle: 'Topluluk Güncellemesi Katkıcısı — Bot ve Director Yapay Zekâsı',
      summary:
        'Left 4 Dead 2: The Last Stand güncellemesinde bot davranışları ve AI Director hata düzeltmeleri ile test süreçlerine katkıda bulundu.',
      details: [
        'Source motorundaki yol bulma (navmesh) uç durumlarını ve AI Director tempo hatalarını inceleyip doğruladı.',
        'Steam üzerinden milyonlarca oyuncuya ulaşan resmi topluluk güncellemesinin test süreçlerine katkı sağladı.',
      ],
      stack: ['Source Motoru', 'Bot Yapay Zekâsı', 'AI Director', 'Navmesh', 'Test & Hata Ayıklama'],
      link: 'https://github.com/thinkfastdev',
      linkLabel: 'GitHub Profilini Aç (@thinkfastdev)',
    },
  },
  {
    id: 'thinkfast-web',
    category: 'web',
    code: 'WEB 1.0/2.0 · NEKOWEB',
    title: 'thinkfast web',
    thumb: makeProjectThumb('NEKOWEB · RETRO HTML', 'thinkfast web', 'Early-2000s Web 1.0/2.0 Personal Homepage', '#accbf1'),
    en: {
      subtitle: 'Early-2000s Web 1.0/2.0 Personal Homepage on Nekoweb',
      summary:
        'Nostalgic early-2000s Web 1.0/2.0 personal homepage built with handcrafted HTML/CSS and hosted on Nekoweb.',
      details: [
        'Inspired by classic Japanese personal portals, monochrome minimal layouts, pixel badges, and indie web craftsmanship.',
        'Zero bloated frameworks—pure semantic markup, fast static delivery, and personal digital garden vibes.',
      ],
      stack: ['HTML', 'CSS', 'JavaScript', 'Web 1.0/2.0 Aesthetics', 'Nekoweb'],
      link: 'https://thinkfast.nekoweb.org/',
      linkLabel: 'Visit thinkfast.nekoweb.org',
    },
    tr: {
      subtitle: 'Nekoweb Üzerinde 2000’ler Başı Web 1.0/2.0 Kişisel Ana Sayfa',
      summary:
        'Nekoweb üzerinde barındırılan, erken 2000’ler Web 1.0/2.0 estetiğine sahip nostaljik kişisel web sitesi.',
      details: [
        'Klasik Japon kişisel web portallarından, minimalist monokrom arayüzlerden ve bağımsız web kültüründen ilham alır.',
        'Ağır kütüphaneler olmadan saf HTML/CSS ile el işçiliğiyle kodlanmıştır.',
      ],
      stack: ['HTML', 'CSS', 'JavaScript', 'Web 1.0/2.0 Estetiği', 'Nekoweb'],
      link: 'https://thinkfast.nekoweb.org/',
      linkLabel: 'thinkfast.nekoweb.org Adresini Aç',
    },
  },
  {
    id: 'beyond-the-black-box',
    category: 'web',
    code: 'ESSAY · AI ARCHITECTURE',
    title: '"Beyond the Black Box"',
    thumb: makeProjectThumb('OP-ED · AI CRITIQUE', 'Beyond the Black Box', 'Critiquing Proprietary AI Architectures', '#f3b562'),
    en: {
      subtitle: 'English Op-Ed Essay on Proprietary AI Architectures',
      summary:
        'English op-ed essay critiquing proprietary Silicon Valley AI architectures, advocating transparency, open weights, and verifiable systems engineering.',
      details: [
        'Examines the epistemic and engineering risks of closed, opaque frontier model pipelines.',
        'Connects scientific computing reproducibility (such as CERN/open physics workflows) with open-weight local inference.',
      ],
      stack: ['AI Research', 'Open-Weight Inference', 'Systems Philosophy', 'Technical Writing'],
      link: 'https://thinkfast.nekoweb.org/',
      linkLabel: 'Read via thinkfast web',
    },
    tr: {
      subtitle: 'Kapalı Yapay Zekâ Mimarileri Üzerine İngilizce Makale',
      summary:
        'Silikon Vadisi’nin kapalı kutu (proprietary) yapay zekâ mimarilerini eleştiren, açık ağırlıklı modelleri ve doğrulanabilir sistem mühendisliğini savunan İngilizce makale.',
      details: [
        'Kapalı ve şeffaf olmayan büyük model hatlarının bilimsel ve mühendislik açısından taşıdığı riskleri inceler.',
        'Bilimsel hesaplamadaki tekrarlanabilirlik ilkelerini yerel açık ağırlıklı yapay zekâ çıkarımıyla ilişkilendirir.',
      ],
      stack: ['Yapay Zekâ Araştırması', 'Açık Ağırlıklı Modeller', 'Sistem Felsefesi', 'Teknik Yazarlık'],
      link: 'https://thinkfast.nekoweb.org/',
      linkLabel: 'thinkfast web Üzerinden İncele',
    },
  },
];

export const I18N = {
  en: {
    langName: 'English',
    docTitles: {
      home: 'Yağız Efe Yıldırım (thinkfast) — Main Menu',
      mission: 'Start Mission — Yağız Efe Yıldırım',
      briefing: 'Briefing & Bio — Yağız Efe Yıldırım',
      experience: 'Experience Log — Yağız Efe Yıldırım',
      stats: 'Stats & Technical Skills — Yağız Efe Yıldırım',
      projects: 'Projects & Writing — Yağız Efe Yıldırım',
      arsenal: 'Engineering Arsenal — Yağız Efe Yıldırım',
      interests: 'Interests & Philosophy — Yağız Efe Yıldırım',
      network: 'Network & Credits — Yağız Efe Yıldırım',
      options: 'Options — Yağız Efe Yıldırım',
    },
    splash: {
      tipLabel: 'TIP',
      loading: 'LOADING DOSSIER...',
      pressAnyKey: 'PRESS ANY KEY OR CLICK TO CONTINUE',
      tips: [
        'Use Arrow Up / Down, Enter, and Esc to navigate every menu screen just like GTA: San Andreas — or click any item.',
        'Switch between English (EN) and Turkish (TR) anytime from the Main Menu or Options.',
        'Freestyle & hypermodern chess preparation: 1. d4 followed by 2. b3 pulls opponents straight out of memorized theory.',
        'Memento Mori, Amor Fati — explore Briefing, Experience, and Projects for CERN CMS, Valve HLX, DeepMind, and Esports logs.',
      ],
    },
    helper: {
      select: 'CLICK LMB / RETURN - SELECT',
      back: 'ESC / BACKSPACE - BACK',
      adjust: 'LEFT / RIGHT - ADJUST',
    },
    passed: {
      title: 'MISSION PASSED!',
      sub: 'RESPECT +  //  HANDLE COPIED & DOSSIER UNLOCKED',
    },
    menu: {
      subtitle: 'YAĞIZ EFE YILDIRIM // İSTANBUL & SINGAPORE',
      items: [
        { route: 'mission', label: 'START MISSION' },
        { route: 'briefing', label: 'BRIEFING' },
        { route: 'experience', label: 'EXPERIENCE' },
        { route: 'stats', label: 'STATS & SKILLS' },
        { route: 'projects', label: 'PROJECTS' },
        { route: 'arsenal', label: 'ARSENAL' },
        { route: 'interests', label: 'INTERESTS' },
        { route: 'network', label: 'NETWORK & CREDITS' },
        { route: 'options', label: 'OPTIONS' },
      ],
    },
    common: {
      back: 'BACK',
      filter: 'FILTER',
      close: 'CLOSE',
      prev: 'PREVIOUS',
      next: 'NEXT',
    },
    mission: {
      title: 'Start Mission',
      sub: 'OPERATIVE DEPLOYMENT // THINKFASTDEV',
      intro:
        'Select an action below to connect with Yağız Efe Yıldırım, inspect active repositories, or visit his retro Nekoweb homepage. Triggering primary deployment copies his handle and unlocks Mission Passed status.',
      copyAction: 'Deploy Contact — Copy @thinkfastdev',
      copyValue: 'HANDLE + LINKS',
      nekowebAction: 'Launch Personal Site (thinkfast web)',
      nekowebValue: 'NEKOWEB.ORG',
      githubAction: 'Open GitHub Repositories',
      githubValue: '@THINKFASTDEV',
      twitterAction: 'Open X / Twitter Feed',
      twitterValue: '@THINKFASTCS',
      cardTitle: 'Operative Dossier — Yağız Efe Yıldırım',
      facts: [
        ['Identity', 'Yağız Efe Yıldırım (19)'],
        ['Base', 'İstanbul, Türkiye / Singapore'],
        ['Aliases', 'thinkfast · thinkfastdev · thinkAI'],
        ['Academic', 'NUS BComp AI + Physics (5.00 Y1 GPA)'],
        ['Research & Dev', 'CERN CMS · Valve (HLX) · DeepMind'],
        ['Esports', 'Former Pro CS IGL/AWP (2022–2025)'],
      ],
      fingerprintLabel: 'PRIMARY HANDLES & ENDPOINTS',
      fingerprint: 'github.com/thinkfastdev  |  x.com/thinkfastcs  |  thinkfast.nekoweb.org',
      notes: [
        'Available for deep systems engineering, AI/ML research collaborations, gameplay/engine architecture, and technical writing.',
        'Native bilingual in Turkish and English (IELTS 9.0 overall); Mensa International member.',
      ],
    },
    briefing: {
      title: 'Briefing',
      sub: 'OBJECTIVE: LOW-LEVEL SYSTEMS, HIGH-ENERGY PHYSICS & INTELLIGENT AGENTS',
      paragraphs: [
        'Yağız Efe Yıldırım (known online as thinkfast, thinkfastdev, and thinkAI) is a 19-year-old software engineer, AI researcher, and former professional Counter-Strike player based in İstanbul, Türkiye.',
        'His engineering work spans low-level C/C++/Rust systems programming, high-energy particle physics data reconstruction pipelines at CERN (CMS Collaboration), gameplay and navigation AI on the HLX project for Valve (via Sperasoft), large language model development at DeepMind, and full-stack desktop/server tooling.',
        'Academically, he reads a Bachelor of Computing in Artificial Intelligence with a minor in Nuclear & Particle Physics at the National University of Singapore (Year 2; 5.00 Year 1 GPA; 2x Dean’s List & Dean’s Scholar List), alongside Tourism Guidance at İstanbul Nişantaşı Üniversitesi where he co-founded the university’s first student organization, the Astronomy & Space Club (Astronomi ve Uzay Kulübü).',
      ],
      factsTitle: 'Profile Parameters',
      facts: [
        ['Full Name', 'Yağız Efe Yıldırım'],
        ['Age & Base', '19 · İstanbul, Türkiye & Singapore'],
        ['NUS Degree', 'BComp in AI + Minor in Nuclear & Particle Physics (Y2)'],
        ['Academic Standing', '5.00 Year 1 GPA · 2x Dean’s List & Dean’s Scholar'],
        ['Second University', 'İstanbul Nişantaşı Üni. — Tourism Guidance'],
        ['Student Leadership', 'Co-Founder, Astronomy & Space Club (Astronomi ve Uzay Kulübü)'],
        ['Olympiads', 'Mathematics Olympiad Gold · Computer Olympiad Winner'],
        ['Collegiate Champion', 'Champion & MVP — TeamNUS ’26 (Singapore)'],
        ['Societies & Lang', 'Mensa International · TR/EN Native Bilingual (IELTS 9.0)'],
      ],
    },
    experience: {
      title: 'Experience',
      sub: 'CAREER & OPERATIONS LOG',
      tracks: [
        { id: 'all', label: 'All (8)' },
        { id: 'eng', label: 'Engineering & AI (5)' },
        { id: 'esports', label: 'Esports & Media (3)' },
      ],
      items: [
        {
          track: 'eng',
          slot: '1: CERN — CMS Collaboration',
          meta: 'Hybrid Research Intern',
          org: 'CERN (via İstanbul Nişantaşı Üniversitesi)',
          points: [
            'Focused on high-throughput computing systems, machine learning, distributed data pipelines, and collision event data reconstruction.',
            'Built and benchmarked workflows across CMSSW, HTCondor batch clusters, the Worldwide LHC Computing Grid (WLCG), and ROOT.',
          ],
        },
        {
          track: 'eng',
          slot: '2: Valve (via Sperasoft) — HLX Project',
          meta: 'Contractor Gameplay Systems & AI Engineer',
          org: 'Valve Corporation (via Sperasoft)',
          points: [
            'Engineered bot and enemy combat/behavior AI, 3D/navmesh navigation systems, and internal developer tooling pipelines on the HLX project.',
            'Worked deeply with Source 2 architecture, deterministic simulation constraints, and gameplay debugging tools.',
          ],
        },
        {
          track: 'eng',
          slot: '3: DeepMind',
          meta: 'AI Intern',
          org: 'Google DeepMind',
          points: [
            'Contributed to large language model (LLM) research, training/evaluation workflows, and model capability development.',
          ],
        },
        {
          track: 'eng',
          slot: '4: Rockstar Games — Grand Theft Auto VI',
          meta: 'Outsource QA & Playtesting Contributor',
          org: 'Rockstar Games (Outsource)',
          points: [
            'Contributed to quality assurance, systemic edge-case reproduction, and structured playtesting passes for Grand Theft Auto VI.',
          ],
        },
        {
          track: 'eng',
          slot: '5: Team Aetheria',
          meta: 'Former AI Lead',
          org: 'Team Aetheria',
          points: [
            'Led artificial intelligence architecture, model experimentation, and technical direction across team engineering initiatives.',
          ],
        },
        {
          track: 'esports',
          slot: '6: Competitive Counter-Strike (2022–2025)',
          meta: 'Pro Player (IGL / AWP) & Analyst',
          org: 'Astralis Talent · NAVI Junior · MOUZ NXT · Aurora Gaming',
          points: [
            'Competed professionally as In-Game Leader (IGL) and AWPer across Astralis Talent, NAVI Junior, MOUZ NXT, Sangal, Istanbul Wildcats, SuperMassive, and Blood&Tears (2022–2025).',
            'Served as tactical & statistical Analyst for Aurora Gaming in 2025, building custom analytical reporting tools.',
          ],
        },
        {
          track: 'esports',
          slot: '7: Yeşil Evren',
          meta: 'Former Writing Team Lead (Başyazar)',
          org: 'Yeşil Evren',
          points: [
            'Led the editorial writing team and authored long-form technical articles covering deep technology and system architectures.',
          ],
        },
        {
          track: 'esports',
          slot: '8: HBO & Independent Localization',
          meta: 'Remote Localization Specialist (6 Months)',
          org: 'HBO / Independent',
          points: [
            'Delivered English–Turkish localization and timing/subtitling across HBO programming as well as independent TV series and anime projects.',
          ],
        },
      ],
    },
    stats: {
      title: 'Stats & Skills',
      sub: 'TECHNICAL CAPABILITIES & COMPETITIVE METRICS',
      cards: [
        {
          icon: 'cpu',
          title: 'Low-Level & Systems',
          body: 'C, C++, Rust, Assembly, Go, C# (.NET 10), Windows API, Source / Source 2 internals, Flash AS3 / JPEXS FFDec reverse engineering & memory reading.',
          label: 'Primary Focus',
          value: 'C++ / Rust / Source 2',
        },
        {
          icon: 'atom',
          title: 'AI, ML & Scientific Computing',
          body: 'Python, PyTorch, TensorFlow, scikit-learn, OpenCV, MATLAB, ROOT, CMSSW, HTCondor, WLCG, and local LLM/VLM & diffusion (LM Studio, ComfyUI).',
          label: 'Grid & Lab Stack',
          value: 'PyTorch / CMSSW / ROOT',
        },
        {
          icon: 'code',
          title: 'Web & Desktop Apps',
          body: 'TypeScript, JavaScript, React, Next.js, TailwindCSS, Tauri, FastAPI, SQL / SQLite, HTML, CSS, Java, and Lua / Luau.',
          label: 'App Runtime',
          value: 'Tauri / Next.js / FastAPI',
        },
        {
          icon: 'terminal',
          title: 'Tools & Infrastructure',
          body: 'Bash, PowerShell, LaTeX, Linux & VMs (Ubuntu, CachyOS), reproducible benchmarks, and dedicated game server administration.',
          label: 'OS Environment',
          value: 'CachyOS / Ubuntu / Win',
        },
        {
          icon: 'globe',
          title: 'Human Languages',
          body: 'Turkish (Native), English (Native, IELTS 9.0), Mandarin Chinese (Basic), Japanese (Kana / Basic), Spanish (Basic), Malay (Beginner).',
          label: 'Bilingual Core',
          value: 'TR + EN (IELTS 9.0)',
        },
        {
          icon: 'trophy',
          title: 'NUS Academic Record',
          body: 'BComp in Artificial Intelligence + Minor in Nuclear & Particle Physics at National University of Singapore (Year 2).',
          label: 'Year 1 GPA',
          value: '5.00 / 5.00 (2x Dean’s)',
        },
        {
          icon: 'star',
          title: 'Olympiads & Mensa',
          body: 'Mathematics Olympiad Gold Medalist, Computer Olympiad Winner, Collegiate Computing Champion & MVP (TeamNUS ’26), Mensa International.',
          label: 'Distinctions',
          value: 'Gold + TeamNUS ’26 MVP',
        },
        {
          icon: 'crosshair',
          title: 'Pro Counter-Strike',
          body: 'Astralis Talent, NAVI Junior, MOUZ NXT, Sangal, Istanbul Wildcats, SuperMassive, Blood&Tears (IGL/AWP) + Aurora Gaming Analyst.',
          label: 'Active Tenure',
          value: '2022–2025 (8 Orgs)',
        },
      ],
    },
    projectsScreen: {
      title: 'Projects',
      sub: 'SYSTEMS, GAME ENGINE TOOLING, AVIONICS & WRITING',
      filters: [
        { id: 'all', label: 'All (8)' },
        { id: 'systems', label: 'Systems & Physics (3)' },
        { id: 'games', label: 'Games & Esports (3)' },
        { id: 'web', label: 'Web & Writing (2)' },
      ],
    },
    arsenal: {
      title: 'Arsenal',
      sub: 'TECHNICAL STACK & WORKFLOW ARCHITECTURE',
      modes: [
        { id: 'systems', label: 'Systems, Physics & AI' },
        { id: 'apps', label: 'Apps, Ops & Languages' },
      ],
      lists: {
        systems: [
          {
            title: 'Data-Oriented & Low-Level Engineering',
            html: 'Write deterministic, cache-friendly systems in <code>C</code>, <code>C++</code>, <code>Rust</code>, <code>Assembly</code>, and <code>Go</code>—applying Structure-of-Arrays (<code>SoATrackHitSet</code>) layouts for high-energy physics reconstruction.',
          },
          {
            title: 'Engine Internals & Reverse Engineering',
            html: 'Build gameplay/navigation AI and server plugins on <code>Source</code>, <code>Source 2</code>, <code>C# (.NET 10)</code>, and <code>Windows API</code>; inspect legacy binaries and <code>Flash AS3</code> clients with <code>JPEXS FFDec</code> and memory analysis.',
          },
          {
            title: 'High-Energy Physics Computing Grid',
            html: 'Process and reconstruct collision datasets using <code>CMSSW</code>, <code>ROOT</code>, <code>HTCondor</code> distributed scheduling, and the <code>WLCG</code> grid infrastructure.',
          },
          {
            title: 'Frontier & Local AI Workflows',
            html: 'Train and evaluate models with <code>Python</code>, <code>PyTorch</code>, <code>TensorFlow</code>, <code>scikit-learn</code>, <code>OpenCV</code>, and <code>MATLAB</code>, paired with open-weight local inference in <code>LM Studio</code> and <code>ComfyUI</code>.',
          },
        ],
        apps: [
          {
            title: 'Desktop & Full-Stack Tooling',
            html: 'Ship lightweight native tools with <code>Tauri</code>, <code>TypeScript</code>, <code>React</code>, <code>Next.js</code>, and <code>TailwindCSS</code> backed by <code>FastAPI</code> and <code>SQL / SQLite</code>.',
          },
          {
            title: 'Linux Systems & Dedicated Game Servers',
            html: 'Automate workflows across <code>CachyOS</code>, <code>Ubuntu</code>, <code>Bash</code>, <code>PowerShell</code>, and <code>LaTeX</code>, managing low-jitter Counter-Strike tournament and PUG servers.',
          },
          {
            title: 'Embedded Telemetry & Avionics',
            html: 'Prototype CanSat and rocket flight computers integrating <code>BMP-280</code> barometric sensors, <code>GPS</code> modules, and <code>LoRa</code> radio links.',
          },
          {
            title: 'Spoken & Written Languages',
            html: 'Native bilingual in <code>Turkish</code> and <code>English (IELTS 9.0)</code>, with working basics in <code>Mandarin Chinese</code>, <code>Japanese (Kana)</code>, <code>Spanish</code>, and beginner <code>Malay</code>.',
          },
        ],
      },
      notes: [
        'Preference for minimal dependencies, transparent architectures, monochrome/retro aesthetics, and measurable performance.',
        'All public projects and experiments are indexed on GitHub (@thinkfastdev) and Nekoweb (thinkfast.nekoweb.org).',
      ],
    },
    interests: {
      title: 'Interests',
      sub: 'DESIGN, GAMING, SPORTS, CHESS, MUSIC & STOICISM',
      filters: [
        { id: 'all', label: 'All (6)' },
        { id: 'tech', label: 'Tech & Gaming (2)' },
        { id: 'culture', label: 'Sports, Arts & Philosophy (4)' },
      ],
      items: [
        {
          cat: 'tech',
          q: 'Systems Aesthetics & Open-Weight AI',
          a: 'Passionate about low-level optimization, reverse engineering, open-weight local AI inference, minimalist monochrome interfaces, and early-2000s Japanese Web 1.0/2.0 personal web design.',
        },
        {
          cat: 'tech',
          q: 'Gaming & Esports Favorites',
          a: 'Counter-Strike (competitive IGL/AWP play, server architecture, tournament organizing), Paradox grand strategy (Europa Universalis IV, Crusader Kings III, Hearts of Iron IV), action/RPGs (Sekiro: Shadows Die Twice, Baldur’s Gate 3, Red Dead Redemption 2, Half-Life), and modded Minecraft.',
        },
        {
          cat: 'culture',
          q: 'Football & Motorsport',
          a: 'Follows Real Madrid, Galatasaray, the Premier League, and the UEFA Champions League closely alongside Formula 1 and MotoGP.',
        },
        {
          cat: 'culture',
          q: 'Freestyle Chess (Chess960) & Repertoire',
          a: 'Enjoys Freestyle Chess (Chess960) for pure calculation over memorization, and plays hypermodern 1. d4 / 2. b3 lines in classical chess.',
        },
        {
          cat: 'culture',
          q: 'Anime, Manga & Heavy Music',
          a: 'Favorite anime & manga include Frieren: Beyond Journey’s End, Berserk, Vagabond, Mushoku Tensei, Hunter x Hunter, and Mobile Suit Gundam: Iron-Blooded Orphans. Listens to Japanese rock/metal, symphonic black metal, and breakcore — especially Galneryus, Ado, Dimmu Borgir, and Goreshit.',
        },
        {
          cat: 'culture',
          q: 'Philosophy — Stoicism',
          a: 'Guided by Stoic principles — Memento Mori and Amor Fati — balancing high-pressure competition and deep research with clarity and composure.',
        },
      ],
    },
    network: {
      title: 'Network',
      sub: 'OFFICIAL HANDLES & ORIGINAL SITE CREDITS',
      links: [
        {
          label: 'GitHub — @thinkfastdev',
          href: 'https://github.com/thinkfastdev',
          icon: 'github',
          desc: 'Source code, C++/Rust/C# repositories, benchmarks, and server plugins.',
        },
        {
          label: 'Personal Homepage — thinkfast web',
          href: 'https://thinkfast.nekoweb.org/',
          icon: 'web',
          desc: 'Early-2000s Web 1.0/2.0 personal site and essays hosted on Nekoweb.',
        },
        {
          label: 'X / Twitter — @thinkfastcs',
          href: 'https://x.com/thinkfastcs',
          icon: 'x',
          desc: 'Updates on AI, systems engineering, esports analysis, and projects.',
        },
        {
          label: 'Original Design Credit — SA:COOP Landing',
          href: 'https://karimov-akbar.github.io/sa-coop-landing/',
          icon: 'spark',
          desc: 'Live SA:COOP landing page created by Akbar Karimov (@Karimov-Akbar) that inspired this site’s layout and menu UX.',
        },
        {
          label: 'Original Creator Repo — Karimov-Akbar/sa-coop-landing',
          href: 'https://github.com/Karimov-Akbar/sa-coop-landing',
          icon: 'code',
          desc: 'Source repository by Akbar Karimov (@Karimov-Akbar) — full credit to the original site makers.',
        },
      ],
    },
    options: {
      title: 'Options',
      sfx: 'Menu Sound Effects (SFX)',
      on: 'ON',
      off: 'OFF',
      volume: 'Master SFX Volume',
      language: 'Display Language',
      replay: 'Replay Loading Splash',
      replayTrigger: 'LAUNCH',
    },
    footer: {
      about:
        'Personal portfolio of Yağız Efe Yıldırım (thinkfast / thinkfastdev / thinkAI) — İstanbul, Türkiye & Singapore.',
      creditPrefix: 'UI layout & pause-menu interaction concept inspired by ',
      creditSiteLabel: 'SA:COOP Landing',
      creditBy: ' created by ',
      creditAuthorLabel: 'Akbar Karimov (@Karimov-Akbar)',
      creditRepoLabel: 'GitHub Repository',
      homage:
        'Pause-menu aesthetic pays homage to Grand Theft Auto: San Andreas (Rockstar North / Rockstar Games). All code, SVG illustrations, icons, and Web Audio synth cues in this repository are original clean-room creations.',
      version: 'thinkfast-dossier v1.0 · Static GitHub Pages Edition',
    },
  },

  tr: {
    langName: 'Türkçe',
    docTitles: {
      home: 'Yağız Efe Yıldırım (thinkfast) — Ana Menü',
      mission: 'Göreve Başla — Yağız Efe Yıldırım',
      briefing: 'Brifing & Özgeçmiş — Yağız Efe Yıldırım',
      experience: 'Kariyer Kayıtları — Yağız Efe Yıldırım',
      stats: 'Beceriler & İstatistikler — Yağız Efe Yıldırım',
      projects: 'Projeler & Yazılar — Yağız Efe Yıldırım',
      arsenal: 'Teknik Donanım — Yağız Efe Yıldırım',
      interests: 'İlgi Alanları & Felsefe — Yağız Efe Yıldırım',
      network: 'Bağlantılar & Teşekkür — Yağız Efe Yıldırım',
      options: 'Ayarlar — Yağız Efe Yıldırım',
    },
    splash: {
      tipLabel: 'İPUCU',
      loading: 'DOSYA YÜKLENİYOR...',
      pressAnyKey: 'DEVAM ETMEK İÇİN BİR TUŞA BASIN VEYA TIKLAYIN',
      tips: [
        'Tıpkı GTA: San Andreas menüsündeki gibi Yukarı / Aşağı ok tuşları, Enter ve Esc ile gezinebilir veya öğelere tıklayabilirsiniz.',
        'Ana Menüden veya Ayarlar ekranından istediğiniz an İngilizce (EN) ve Türkçe (TR) arasında geçiş yapabilirsiniz.',
        'Freestyle satranç ve hipermodern açılış hazırlığı: 1. d4 ardından 2. b3 rakipleri ezber teoriden çıkarır.',
        'Memento Mori, Amor Fati — CERN CMS, Valve HLX, DeepMind ve espor kariyeri için Brifing ve Kariyer bölümlerine göz atın.',
      ],
    },
    helper: {
      select: 'SOL TIK / ENTER - SEÇ',
      back: 'ESC / BACKSPACE - GERİ',
      adjust: 'SOL / SAĞ OK - AYARLA',
    },
    passed: {
      title: 'MISSION PASSED!',
      sub: 'RESPECT +  //  KULLANICI ADI KOPYALANDI',
    },
    menu: {
      subtitle: 'YAĞIZ EFE YILDIRIM // İSTANBUL & SİNGAPUR',
      items: [
        { route: 'mission', label: 'GÖREVE BAŞLA' },
        { route: 'briefing', label: 'BRİFİNG' },
        { route: 'experience', label: 'KARİYER' },
        { route: 'stats', label: 'BECERİLER' },
        { route: 'projects', label: 'PROJELER' },
        { route: 'arsenal', label: 'TEKNİK YIĞIN' },
        { route: 'interests', label: 'İLGİ ALANLARI' },
        { route: 'network', label: 'BAĞLANTILAR' },
        { route: 'options', label: 'AYARLAR' },
      ],
    },
    common: {
      back: 'GERİ',
      filter: 'FİLTRE',
      close: 'KAPAT',
      prev: 'ÖNCEKİ',
      next: 'SONRAKİ',
    },
    mission: {
      title: 'Göreve Başla',
      sub: 'OPERASYON MERKEZİ // THINKFASTDEV',
      intro:
        'Yağız Efe Yıldırım ile iletişime geçmek, açık kaynak projelerini incelemek veya Nekoweb üzerindeki kişisel sitesini ziyaret etmek için aşağıdan bir işlem seçin. İletişim satırına tıklamak kullanıcı adını kopyalar ve Mission Passed ekranını tetikler.',
      copyAction: 'İletişimi Başlat — @thinkfastdev Kopyala',
      copyValue: 'KULLANICI ADI',
      nekowebAction: 'Kişisel Siteyi Aç (thinkfast web)',
      nekowebValue: 'NEKOWEB.ORG',
      githubAction: 'GitHub Projelerini İncele',
      githubValue: '@THINKFASTDEV',
      twitterAction: 'X / Twitter Hesabını Aç',
      twitterValue: '@THINKFASTCS',
      cardTitle: 'Operatör Dosyası — Yağız Efe Yıldırım',
      facts: [
        ['Kimlik', 'Yağız Efe Yıldırım (19)'],
        ['Konum', 'İstanbul, Türkiye / Singapur'],
        ['Mahlaslar', 'thinkfast · thinkfastdev · thinkAI'],
        ['Akademik', 'NUS Yapay Zekâ + Fizik Yandalı (5.00 GPA)'],
        ['Araştırma & Ar-Ge', 'CERN CMS · Valve (HLX) · DeepMind'],
        ['Espor', 'Eski Profesyonel CS Oyuncusu IGL/AWP (2022–2025)'],
      ],
      fingerprintLabel: 'ANA HESAPLAR VE ADRESLER',
      fingerprint: 'github.com/thinkfastdev  |  x.com/thinkfastcs  |  thinkfast.nekoweb.org',
      notes: [
        'Düşük seviyeli sistem mühendisliği, yapay zekâ araştırmaları, oyun motoru mimarileri ve teknik yazarlık projelerine açıktır.',
        'Türkçe ve İngilizce ana dil seviyesinde (IELTS 9.0); Mensa International üyesi.',
      ],
    },
    briefing: {
      title: 'Brifing',
      sub: 'HEDEF: DÜŞÜK SEVİYELİ SİSTEMLER, YÜKSEK ENERJİ FİZİĞİ VE YAPAY ZEKÂ',
      paragraphs: [
        'Yağız Efe Yıldırım (internette thinkfast, thinkfastdev ve thinkAI olarak bilinir), İstanbul merkezli 19 yaşında bir yazılım mühendisi, yapay zekâ araştırmacısı ve eski profesyonel Counter-Strike oyuncusudur.',
        'Çalışmaları; düşük seviyeli C/C++/Rust sistem mühendisliği, CERN (CMS İşbirliği) bünyesinde yüksek enerji fiziği veri rekonstrüksiyon hatları, Valve’ın HLX projesinde (Sperasoft üzerinden) oynanış ve navigasyon yapay zekâsı, DeepMind’da büyük dil modeli geliştirme ve uçtan uca masaüstü/sunucu araçlarını kapsar.',
        'Eğitimini Singapur Ulusal Üniversitesi’nde (NUS) Yapay Zekâ lisans programı ve Nükleer & Parçacık Fiziği yandalında sürdürmekte (2. Sınıf; 5.00 1. Sınıf GPA; 2x Onur Listesi & Dean’s Scholar); aynı zamanda İstanbul Nişantaşı Üniversitesi Turizm Rehberliği bölümünde okumakta olup üniversitenin ilk öğrenci kulübü olan Astronomi ve Uzay Kulübü’nün kurucu ortağıdır.',
      ],
      factsTitle: 'Profil Parametreleri',
      facts: [
        ['Ad Soyad', 'Yağız Efe Yıldırım'],
        ['Yaş & Konum', '19 · İstanbul, Türkiye & Singapur'],
        ['NUS Lisans', 'Yapay Zekâ BComp + Nükleer & Parçacık Fiziği Yandalı'],
        ['Akademik Başarı', '5.00 1. Sınıf GPA · 2x Dean’s List & Dean’s Scholar'],
        ['İkinci Üniversite', 'İstanbul Nişantaşı Üni. — Turizm Rehberliği'],
        ['Öğrenci Liderliği', 'Kurucu Ortak, Astronomi ve Uzay Kulübü'],
        ['Olimpiyatlar', 'Matematik Olimpiyatı Altın · Bilgisayar Olimpiyatı Birincisi'],
        ['Üniversitelerarası', 'Şampiyon & MVP — TeamNUS ’26 (Singapur)'],
        ['Topluluk & Dil', 'Mensa International · TR/EN İki Dilli (IELTS 9.0)'],
      ],
    },
    experience: {
      title: 'Kariyer',
      sub: 'DENEYİM VE GÖREV KAYITLARI',
      tracks: [
        { id: 'all', label: 'Tümü (8)' },
        { id: 'eng', label: 'Mühendislik & YZ (5)' },
        { id: 'esports', label: 'Espor & Medya (3)' },
      ],
      items: [
        {
          track: 'eng',
          slot: '1: CERN — CMS İşbirliği',
          meta: 'Hibrit Araştırma Stajyeri',
          org: 'CERN (İstanbul Nişantaşı Üniversitesi aracılığıyla)',
          points: [
            'CMSSW, HTCondor, WLCG ve ROOT kullanarak hesaplama sistemleri, makine öğrenmesi, veri hatları ve çarpışma verisi rekonstrüksiyonu üzerine çalıştı.',
          ],
        },
        {
          track: 'eng',
          slot: '2: Valve (Sperasoft aracılığıyla) — HLX Projesi',
          meta: 'Sözleşmeli Oynanış Sistemleri & Yapay Zekâ Mühendisi',
          org: 'Valve Corporation (Sperasoft)',
          points: [
            'HLX projesinde bot/düşman yapay zekâsı, navigasyon sistemleri ve geliştirici araç hatlarını inşa etti.',
          ],
        },
        {
          track: 'eng',
          slot: '3: DeepMind',
          meta: 'Yapay Zekâ Stajyeri',
          org: 'Google DeepMind',
          points: [
            'Büyük dil modellerinin (LLM) geliştirilmesi ve değerlendirme süreçlerine katkıda bulundu.',
          ],
        },
        {
          track: 'eng',
          slot: '4: Rockstar Games — Grand Theft Auto VI',
          meta: 'Dış Kaynak QA & Oynanış Test Katkıcısı',
          org: 'Rockstar Games',
          points: [
            'Grand Theft Auto VI için kalite kontrol (QA), hata tekrarlama ve kapsamlı oynanış testlerine katkıda bulundu.',
          ],
        },
        {
          track: 'eng',
          slot: '5: Team Aetheria',
          meta: 'Eski Yapay Zekâ Lideri (AI Lead)',
          org: 'Team Aetheria',
          points: [
            'Yapay zekâ mimarisi, model deneyleri ve teknik yol haritasına liderlik etti.',
          ],
        },
        {
          track: 'esports',
          slot: '6: Profesyonel Counter-Strike (2022–2025)',
          meta: 'Profesyonel Oyuncu (IGL / AWP) & Analist',
          org: 'Astralis Talent · NAVI Junior · MOUZ NXT · Aurora Gaming',
          points: [
            'Astralis Talent, NAVI Junior, MOUZ NXT, Sangal, Istanbul Wildcats, SuperMassive ve Blood&Tears takımlarında IGL ve AWPer olarak profesyonel düzeyde mücadele etti.',
            '2025 yılında Aurora Gaming kadrosunda Analist olarak görev aldı.',
          ],
        },
        {
          track: 'esports',
          slot: '7: Yeşil Evren',
          meta: 'Eski Başyazar (Writing Team Lead)',
          org: 'Yeşil Evren',
          points: [
            'Yazar ekibine liderlik ederek derin teknoloji ve sistem mimarileri üzerine kapsamlı makaleler kaleme aldı.',
          ],
        },
        {
          track: 'esports',
          slot: '8: HBO & Bağımsız Yerelleştirme',
          meta: 'Uzaktan Yerelleştirme Uzmanı (6 Ay)',
          org: 'HBO / Bağımsız',
          points: [
            'HBO yapımlarının yanı sıra çeşitli dizi ve anime projelerinde İngilizce–Türkçe altyazı ve yerelleştirme çalışmaları yürüttü.',
          ],
        },
      ],
    },
    stats: {
      title: 'Beceriler',
      sub: 'TEKNİK YETKİNLİKLER VE İSTATİSTİKLER',
      cards: [
        {
          icon: 'cpu',
          title: 'Düşük Seviye & Sistemler',
          body: 'C, C++, Rust, Assembly, Go, C# (.NET 10), Windows API, Source / Source 2 iç yapıları, tersine mühendislik (Flash AS3 / JPEXS FFDec, bellek okuma).',
          label: 'Ana Odak',
          value: 'C++ / Rust / Source 2',
        },
        {
          icon: 'atom',
          title: 'YZ, ML & Bilimsel Hesaplama',
          body: 'Python, PyTorch, TensorFlow, scikit-learn, OpenCV, MATLAB, ROOT, CMSSW, HTCondor, WLCG, yerel LLM/VLM ve difüzyon (LM Studio, ComfyUI).',
          label: 'Araştırma Yığını',
          value: 'PyTorch / CMSSW / ROOT',
        },
        {
          icon: 'code',
          title: 'Web & Masaüstü Uygulamaları',
          body: 'TypeScript, JavaScript, React, Next.js, TailwindCSS, Tauri, FastAPI, SQL / SQLite, HTML, CSS, Java ve Lua / Luau.',
          label: 'Uygulama Çatısı',
          value: 'Tauri / Next.js / FastAPI',
        },
        {
          icon: 'terminal',
          title: 'Araçlar & Altyapı',
          body: 'Bash, PowerShell, LaTeX, Linux/VM (Ubuntu, CachyOS), kıyaslama otomasyonu ve özel oyun sunucusu yönetimi.',
          label: 'Sistem Ortamı',
          value: 'CachyOS / Ubuntu / Win',
        },
        {
          icon: 'globe',
          title: 'Konuşulan Diller',
          body: 'Türkçe (Ana dil), İngilizce (Ana dil, IELTS 9.0), Mandarin Çincesi (Temel), Japonca (Kana / Temel), İspanyolca (Temel), Malayca (Başlangıç).',
          label: 'Çift Anadil',
          value: 'TR + EN (IELTS 9.0)',
        },
        {
          icon: 'trophy',
          title: 'NUS Akademik Performans',
          body: 'Singapur Ulusal Üniversitesi Yapay Zekâ Lisansı + Nükleer & Parçacık Fiziği Yandalı (2. Sınıf).',
          label: '1. Sınıf Ortalaması',
          value: '5.00 / 5.00 (2x Onur)',
        },
        {
          icon: 'star',
          title: 'Olimpiyatlar & Mensa',
          body: 'Matematik Olimpiyatı Altın Madalya, Bilgisayar Olimpiyatı Birinciliği, TeamNUS ’26 Şampiyonu & MVP, Mensa International üyesi.',
          label: 'Ödüller',
          value: 'Altın + TeamNUS ’26 MVP',
        },
        {
          icon: 'crosshair',
          title: 'Profesyonel Counter-Strike',
          body: 'Astralis Talent, NAVI Junior, MOUZ NXT, Sangal, Istanbul Wildcats, SuperMassive, Blood&Tears (IGL/AWP) + Aurora Gaming Analisti.',
          label: 'Kariyer Dönemi',
          value: '2022–2025 (8 Kulüp)',
        },
      ],
    },
    projectsScreen: {
      title: 'Projeler',
      sub: 'SİSTEMLER, OYUN MOTORU ARAÇLARI, AVİYONİK VE YAZILAR',
      filters: [
        { id: 'all', label: 'Tümü (8)' },
        { id: 'systems', label: 'Sistem & Fizik (3)' },
        { id: 'games', label: 'Oyun & Espor (3)' },
        { id: 'web', label: 'Web & Yazı (2)' },
      ],
    },
    arsenal: {
      title: 'Teknik Yığın',
      sub: 'MÜHENDİSLİK MİMARİSİ VE ÇALIŞMA DÜZENİ',
      modes: [
        { id: 'systems', label: 'Sistem, Fizik & YZ' },
        { id: 'apps', label: 'Uygulama, Sunucu & Dil' },
      ],
      lists: {
        systems: [
          {
            title: 'Veri Odaklı & Düşük Seviyeli Mühendislik',
            html: '<code>C</code>, <code>C++</code>, <code>Rust</code>, <code>Assembly</code> ve <code>Go</code> ile önbellek dostu, deterministik sistemler ve parçacık fiziği için <code>SoATrackHitSet</code> veri yapıları.',
          },
          {
            title: 'Oyun Motoru İç Yapıları & Tersine Mühendislik',
            html: '<code>Source</code>, <code>Source 2</code>, <code>C# (.NET 10)</code> ve <code>Windows API</code> üzerinde yapay zekâ ve sunucu eklentileri; <code>JPEXS FFDec</code> ile <code>Flash AS3</code> ve bellek analizi.',
          },
          {
            title: 'Yüksek Enerji Fiziği Hesaplama Ağı',
            html: '<code>CMSSW</code>, <code>ROOT</code>, <code>HTCondor</code> ve <code>WLCG</code> hesaplama ızgarası üzerinde büyük ölçekli çarpışma verisi işleme.',
          },
          {
            title: 'Büyük Modeller & Yerel Çıkarım',
            html: '<code>Python</code>, <code>PyTorch</code>, <code>TensorFlow</code>, <code>scikit-learn</code>, <code>OpenCV</code> ve <code>MATLAB</code> ile araştırma; <code>LM Studio</code> ve <code>ComfyUI</code> ile yerel açık ağırlıklı model iş akışları.',
          },
        ],
        apps: [
          {
            title: 'Masaüstü & Tam Yığın Uygulamalar',
            html: '<code>Tauri</code>, <code>TypeScript</code>, <code>React</code>, <code>Next.js</code>, <code>TailwindCSS</code>, <code>FastAPI</code> ve <code>SQL / SQLite</code> ile hızlı yerel ve web araçları.',
          },
          {
            title: 'Linux Sistemler & Oyun Sunucuları',
            html: '<code>CachyOS</code>, <code>Ubuntu</code>, <code>Bash</code>, <code>PowerShell</code> ve <code>LaTeX</code> otomasyonu; düşük gecikmeli rekabetçi CS2 turnuva sunucuları.',
          },
          {
            title: 'Aviyonik & Uzak Telemetri',
            html: '<code>BMP-280</code> basınç sensörü, <code>GPS</code> ve <code>LoRa</code> modüllerini birleştiren roket ve CanSat uçuş bilgisayarı prototipleri.',
          },
          {
            title: 'İnsan Dilleri',
            html: '<code>Türkçe</code> ve <code>İngilizce (IELTS 9.0)</code> ana dil yetkinliği; temel <code>Mandarin Çincesi</code>, <code>Japonca (Kana)</code>, <code>İspanyolca</code> ve başlangıç seviyesi <code>Malayca</code>.',
          },
        ],
      },
      notes: [
        'Az bağımlılık, şeffaf sistem mimarisi, minimalist monokrom ve erken 2000’ler web estetiği temel tasarım ilkeleridir.',
        'Tüm açık kaynak kodlar GitHub (@thinkfastdev) ve kişisel yazılar Nekoweb (thinkfast.nekoweb.org) üzerindedir.',
      ],
    },
    interests: {
      title: 'İlgi Alanları',
      sub: 'TASARIM, OYUN, SPOR, SATRANÇ, MÜZİK VE STOACILIK',
      filters: [
        { id: 'all', label: 'Tümü (6)' },
        { id: 'tech', label: 'Teknoloji & Oyun (2)' },
        { id: 'culture', label: 'Spor, Sanat & Felsefe (4)' },
      ],
      items: [
        {
          cat: 'tech',
          q: 'Sistem Estetiği ve Açık Ağırlıklı Yapay Zekâ',
          a: 'Düşük seviyeli optimizasyon, tersine mühendislik, yerel açık ağırlıklı yapay zekâ modelleri, minimalist monokrom arayüzler ve erken 2000’ler Japon Web 1.0/2.0 estetiği.',
        },
        {
          cat: 'tech',
          q: 'Oyun Dünyası ve Espor',
          a: 'Counter-Strike (rekabetçi oyunculuk, sunucu mimarisi, turnuva organizasyonu), büyük strateji (EU4, CK3, HOI4), aksiyon/RPG (Sekiro, Baldur’s Gate 3, Red Dead Redemption 2, Half-Life) ve modlu Minecraft.',
        },
        {
          cat: 'culture',
          q: 'Futbol ve Motorsporları',
          a: 'Real Madrid, Galatasaray, Premier League ve Şampiyonlar Ligi’nin yanı sıra Formula 1 ve MotoGP takipçisi.',
        },
        {
          cat: 'culture',
          q: 'Freestyle Satranç (Chess960) & Açılışlar',
          a: 'Ezber teoriden ziyade saf hesaplamayı öne çıkaran Freestyle Satranç (Chess960) ve klasik satrançta hipermodern 1. d4 / 2. b3 varyantları.',
        },
        {
          cat: 'culture',
          q: 'Anime, Manga ve Müzik',
          a: 'Favori anime ve mangalar: Frieren, Berserk, Vagabond, Mushoku Tensei, Hunter x Hunter ve Gundam: Iron-Blooded Orphans. Müzikte Japon rock/metal, senfonik black metal ve breakcore (Galneryus, Ado, Dimmu Borgir, Goreshit).',
        },
        {
          cat: 'culture',
          q: 'Felsefe — Stoacılık',
          a: 'Memento Mori ve Amor Fati ilkeleri ekseninde Stoacı düşünce.',
        },
      ],
    },
    network: {
      title: 'Bağlantılar',
      sub: 'RESMİ HESAPLAR VE ORİJİNAL TASARIM TEŞEKKÜRÜ',
      links: [
        {
          label: 'GitHub — @thinkfastdev',
          href: 'https://github.com/thinkfastdev',
          icon: 'github',
          desc: 'C++, Rust, C# projeleri, kıyaslama araçları ve sunucu eklentileri.',
        },
        {
          label: 'Kişisel Web Sitesi — thinkfast web',
          href: 'https://thinkfast.nekoweb.org/',
          icon: 'web',
          desc: 'Nekoweb üzerinde barındırılan erken 2000’ler Web 1.0/2.0 kişisel ana sayfa ve yazılar.',
        },
        {
          label: 'X / Twitter — @thinkfastcs',
          href: 'https://x.com/thinkfastcs',
          icon: 'x',
          desc: 'Yapay zekâ, sistem mühendisliği ve espor üzerine paylaşımlar.',
        },
        {
          label: 'Orijinal Tasarım İlhamı — SA:COOP Landing',
          href: 'https://karimov-akbar.github.io/sa-coop-landing/',
          icon: 'spark',
          desc: 'Bu sitenin menü düzenine ve etkileşimlerine ilham veren, Akbar Karimov (@Karimov-Akbar) tarafından tasarlanan SA:COOP sayfası.',
        },
        {
          label: 'Orijinal Site Kaynak Deposu — Karimov-Akbar/sa-coop-landing',
          href: 'https://github.com/Karimov-Akbar/sa-coop-landing',
          icon: 'code',
          desc: 'Akbar Karimov (@Karimov-Akbar) tarafından geliştirilen orijinal kaynak deposu — orijinal site yapımcılarına teşekkürlerle.',
        },
      ],
    },
    options: {
      title: 'Ayarlar',
      sfx: 'Menü Ses Efektleri (SFX)',
      on: 'AÇIK',
      off: 'KAPALI',
      volume: 'Ses Seviyesi',
      language: 'Arayüz Dili',
      replay: 'Açılış Ekranını Tekrar Oynat',
      replayTrigger: 'BAŞLAT',
    },
    footer: {
      about:
        'Yağız Efe Yıldırım (thinkfast / thinkfastdev / thinkAI) kişisel portfolyosu — İstanbul, Türkiye & Singapur.',
      creditPrefix: 'Arayüz düzeni ve duraklatma menüsü etkileşim tasarımı için orijinal site yapımcısı: ',
      creditSiteLabel: 'SA:COOP Landing',
      creditBy: ' — Geliştirici: ',
      creditAuthorLabel: 'Akbar Karimov (@Karimov-Akbar)',
      creditRepoLabel: 'GitHub Deposu',
      homage:
        'Menü estetiği Grand Theft Auto: San Andreas (Rockstar North / Rockstar Games) arayüzüne saygı duruşudur. Bu sitedeki tüm kodlar, SVG çizimler, ikonlar ve Web Audio sesleri sıfırdan özgün olarak üretilmiştir.',
      version: 'thinkfast-dossier v1.0 · GitHub Pages Sürümü',
    },
  },
};
