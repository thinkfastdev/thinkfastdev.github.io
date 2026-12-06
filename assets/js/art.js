// Clean-room GTA: San Andreas–inspired cel-shaded SVG illustrations & radar icons
// Crafted specifically for Yağız Efe Yıldırım (thinkfast / thinkfastdev)

const svgToDataUri = (svg) =>
  `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg.trim())}`;

const escXml = (s) =>
  String(s)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;');

export const ARTWORKS = {
  istanbul: {
    alt: 'Stylized dusk illustration of İstanbul featuring Galata Tower, Bosphorus Bridge, and ferries',
    src: svgToDataUri(`
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 400">
        <defs>
          <linearGradient id="sky1" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#13192b"/>
            <stop offset="48%" stop-color="#3b2d54"/>
            <stop offset="82%" stop-color="#b85d3b"/>
            <stop offset="100%" stop-color="#e39b4f"/>
          </linearGradient>
          <linearGradient id="sea1" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#1e3554"/>
            <stop offset="100%" stop-color="#080d16"/>
          </linearGradient>
          <pattern id="dots1" width="8" height="8" patternUnits="userSpaceOnUse">
            <circle cx="2" cy="2" r="1" fill="#000" fill-opacity="0.22"/>
          </pattern>
        </defs>
        <rect width="600" height="400" fill="#000"/>
        <rect x="8" y="8" width="584" height="384" fill="url(#sky1)" stroke="#000" stroke-width="6"/>
        <circle cx="430" cy="145" r="56" fill="#f3b562" stroke="#000" stroke-width="4"/>
        <circle cx="430" cy="145" r="44" fill="#fbd28b" opacity="0.65"/>
        <!-- Distant hills & Bosphorus Bridge -->
        <path d="M8 255 L110 225 L210 245 L330 220 L470 242 L592 218 L592 275 L8 275 Z" fill="#121826" stroke="#000" stroke-width="4"/>
        <!-- Bridge towers & suspension cables -->
        <rect x="275" y="158" width="10" height="112" fill="#0c1018" stroke="#000" stroke-width="3"/>
        <rect x="485" y="158" width="10" height="112" fill="#0c1018" stroke="#000" stroke-width="3"/>
        <path d="M210 232 Q245 215 280 162 Q385 246 490 162 Q535 212 585 232" fill="none" stroke="#000" stroke-width="4"/>
        <line x1="205" y1="234" x2="590" y2="234" stroke="#accbf1" stroke-width="3"/>
        <line x1="205" y1="237" x2="590" y2="237" stroke="#000" stroke-width="3"/>
        <!-- Galata silhouette foreground -->
        <path d="M8 280 L65 255 L125 248 L125 142 L152 96 L179 142 L179 252 L245 268 L280 280 Z" fill="#171f2e" stroke="#000" stroke-width="5" stroke-linejoin="round"/>
        <rect x="135" y="152" width="34" height="8" fill="#f3b562" stroke="#000" stroke-width="2"/>
        <rect x="142" y="170" width="8" height="14" fill="#accbf1"/>
        <rect x="155" y="170" width="8" height="14" fill="#accbf1"/>
        <line x1="152" y1="74" x2="152" y2="96" stroke="#000" stroke-width="4"/>
        <!-- Sea -->
        <rect x="8" y="274" width="584" height="118" fill="url(#sea1)" stroke="#000" stroke-width="5"/>
        <!-- Shimmer reflections -->
        <path d="M395 292 H465 M405 306 H455 M418 320 H448 M135 298 H175" stroke="#f3b562" stroke-width="3" opacity="0.7"/>
        <path d="M260 335 H350 M80 350 H190 M450 358 H540" stroke="#accbf1" stroke-width="2" opacity="0.45"/>
        <rect x="8" y="8" width="584" height="384" fill="url(#dots1)"/>
        <!-- GTA comic inner frame -->
        <rect x="14" y="14" width="572" height="372" fill="none" stroke="#accbf1" stroke-opacity="0.35" stroke-width="2"/>
        <text x="28" y="372" fill="#accbf1" font-family="Impact, sans-serif" font-size="20" letter-spacing="2" stroke="#000" stroke-width="4" paint-order="stroke">İSTANBUL // 41.0082° N</text>
      </svg>
    `),
  },

  cern: {
    alt: 'Stylized illustration of the CERN CMS particle detector cavern and collision tracks',
    src: svgToDataUri(`
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 400">
        <defs>
          <radialGradient id="cmsGlow" cx="55%" cy="50%" r="55%">
            <stop offset="0%" stop-color="#accbf1" stop-opacity="0.55"/>
            <stop offset="45%" stop-color="#27476e" stop-opacity="0.8"/>
            <stop offset="100%" stop-color="#070b12"/>
          </radialGradient>
        </defs>
        <rect width="600" height="400" fill="#000"/>
        <rect x="8" y="8" width="584" height="384" fill="url(#cmsGlow)" stroke="#000" stroke-width="6"/>
        <!-- Detector octagonal rings -->
        <g transform="translate(330,198)" stroke="#000" stroke-linejoin="round">
          <polygon points="-145,-60 -60,-145 60,-145 145,-60 145,60 60,145 -60,145 -145,60" fill="#1a2636" stroke-width="6"/>
          <polygon points="-112,-46 -46,-112 46,-112 112,-46 112,46 46,112 -46,112 -112,46" fill="#2c3e55" stroke-width="5"/>
          <polygon points="-78,-32 -32,-78 32,-78 78,-32 78,32 32,78 -32,78 -78,32" fill="#131c29" stroke-width="4"/>
          <circle r="44" fill="#0b1119" stroke="#accbf1" stroke-width="3"/>
          <!-- High-energy collision tracks -->
          <path d="M0,0 Q-60,-90 -190,-120 M0,0 Q80,-75 210,-105 M0,0 Q95,50 220,120 M0,0 Q-85,65 -240,130 M0,0 Q-20,-110 -45,-175 M0,0 Q30,105 70,175" fill="none" stroke="#accbf1" stroke-width="2.5"/>
          <path d="M0,0 Q-95,-20 -260,-35 M0,0 Q110,-10 230,15" fill="none" stroke="#f3b562" stroke-width="3"/>
          <circle r="8" fill="#fff" stroke="#000" stroke-width="2"/>
        </g>
        <!-- Beamline pipe left -->
        <rect x="8" y="188" width="285" height="20" fill="#4a5a6b" stroke="#000" stroke-width="4"/>
        <rect x="14" y="14" width="572" height="372" fill="none" stroke="#accbf1" stroke-opacity="0.35" stroke-width="2"/>
        <text x="28" y="372" fill="#accbf1" font-family="Impact, sans-serif" font-size="20" letter-spacing="2" stroke="#000" stroke-width="4" paint-order="stroke">CERN CMS // HLT PIPELINE</text>
      </svg>
    `),
  },

  esports: {
    alt: 'Stylized Counter-Strike esports arena spotlight, AWP scope reticle, and tactical radar',
    src: svgToDataUri(`
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 400">
        <defs>
          <linearGradient id="arenaBg" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stop-color="#0b1017"/>
            <stop offset="55%" stop-color="#1b2b3f"/>
            <stop offset="100%" stop-color="#3d2b18"/>
          </linearGradient>
        </defs>
        <rect width="600" height="400" fill="#000"/>
        <rect x="8" y="8" width="584" height="384" fill="url(#arenaBg)" stroke="#000" stroke-width="6"/>
        <!-- Stage spotlights -->
        <polygon points="110,8 190,8 300,320 40,320" fill="#accbf1" opacity="0.14"/>
        <polygon points="410,8 490,8 560,320 300,320" fill="#f3b562" opacity="0.16"/>
        <!-- Tactical scope geometry -->
        <g transform="translate(360,195)">
          <circle r="118" fill="#090e14" fill-opacity="0.8" stroke="#000" stroke-width="7"/>
          <circle r="110" fill="none" stroke="#accbf1" stroke-width="3"/>
          <circle r="68" fill="none" stroke="#4a5a6b" stroke-width="2" stroke-dasharray="8 6"/>
          <line x1="-130" y1="0" x2="130" y2="0" stroke="#accbf1" stroke-width="2.5"/>
          <line x1="0" y1="-130" x2="0" y2="130" stroke="#accbf1" stroke-width="2.5"/>
          <circle r="5" fill="#f3b562"/>
        </g>
        <!-- Stage horizon -->
        <path d="M8 320 L592 320 L592 392 L8 392 Z" fill="#0c1118" stroke="#000" stroke-width="5"/>
        <rect x="14" y="14" width="572" height="372" fill="none" stroke="#accbf1" stroke-opacity="0.35" stroke-width="2"/>
        <text x="28" y="372" fill="#accbf1" font-family="Impact, sans-serif" font-size="20" letter-spacing="2" stroke="#000" stroke-width="4" paint-order="stroke">IGL / AWP // 2022–2025</text>
      </svg>
    `),
  },

  aerospace: {
    alt: 'Stylized rocket launch, CanSat telemetry waves, and orbital trajectory grid',
    src: svgToDataUri(`
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 400">
        <defs>
          <linearGradient id="spaceBg" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#05080f"/>
            <stop offset="65%" stop-color="#162840"/>
            <stop offset="100%" stop-color="#593822"/>
          </linearGradient>
        </defs>
        <rect width="600" height="400" fill="#000"/>
        <rect x="8" y="8" width="584" height="384" fill="url(#spaceBg)" stroke="#000" stroke-width="6"/>
        <!-- Telemetry rings -->
        <circle cx="185" cy="145" r="35" fill="none" stroke="#accbf1" stroke-opacity="0.4" stroke-width="2"/>
        <circle cx="185" cy="145" r="65" fill="none" stroke="#accbf1" stroke-opacity="0.25" stroke-width="2" stroke-dasharray="6 6"/>
        <!-- Trajectory arc -->
        <path d="M90 360 Q250 180 460 75" fill="none" stroke="#f3b562" stroke-width="4" stroke-dasharray="10 6"/>
        <!-- Rocket silhouette -->
        <g transform="translate(425,112) rotate(42)" stroke="#000" stroke-width="4" stroke-linejoin="round">
          <path d="M0,-52 L18,-14 L18,38 L-18,38 L-18,-14 Z" fill="#e1e1e1"/>
          <path d="M0,-52 L18,-14 L-18,-14 Z" fill="#accbf1"/>
          <polygon points="-18,18 -34,44 -18,38" fill="#4a5a6b"/>
          <polygon points="18,18 34,44 18,38" fill="#4a5a6b"/>
          <polygon points="-10,38 0,74 10,38" fill="#f3b562"/>
        </g>
        <!-- CanSat module -->
        <g transform="translate(185,145)" stroke="#000" stroke-width="3">
          <rect x="-18" y="-24" width="36" height="48" rx="4" fill="#2c3e55"/>
          <line x1="-18" y1="-8" x2="18" y2="-8" stroke="#accbf1" stroke-width="2"/>
          <line x1="0" y1="-24" x2="0" y2="-42" stroke="#f3b562" stroke-width="3"/>
        </g>
        <rect x="14" y="14" width="572" height="372" fill="none" stroke="#accbf1" stroke-opacity="0.35" stroke-width="2"/>
        <text x="28" y="372" fill="#accbf1" font-family="Impact, sans-serif" font-size="20" letter-spacing="2" stroke="#000" stroke-width="4" paint-order="stroke">ATLAS AEROSPACE // LORA TELEMETRY</text>
      </svg>
    `),
  },

  singapore: {
    alt: 'Stylized skyline and neural architecture grid representing NUS Singapore AI & Physics studies',
    src: svgToDataUri(`
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 400">
        <defs>
          <linearGradient id="sgBg" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#09111e"/>
            <stop offset="60%" stop-color="#1f3858"/>
            <stop offset="100%" stop-color="#111b29"/>
          </linearGradient>
        </defs>
        <rect width="600" height="400" fill="#000"/>
        <rect x="8" y="8" width="584" height="384" fill="url(#sgBg)" stroke="#000" stroke-width="6"/>
        <!-- Perspective grid -->
        <g stroke="#accbf1" stroke-opacity="0.22" stroke-width="1.5">
          <line x1="8" y1="290" x2="592" y2="290"/>
          <line x1="8" y1="320" x2="592" y2="320"/>
          <line x1="8" y1="355" x2="592" y2="355"/>
          <line x1="300" y1="260" x2="60" y2="392"/>
          <line x1="300" y1="260" x2="200" y2="392"/>
          <line x1="300" y1="260" x2="400" y2="392"/>
          <line x1="300" y1="260" x2="540" y2="392"/>
        </g>
        <!-- Stylized triple towers + skypark silhouette -->
        <g fill="#141e2e" stroke="#000" stroke-width="4" stroke-linejoin="round">
          <rect x="295" y="128" width="32" height="145"/>
          <rect x="365" y="128" width="32" height="145"/>
          <rect x="435" y="128" width="32" height="145"/>
          <path d="M272 116 H498 Q482 132 456 132 H285 Z" fill="#accbf1"/>
          <rect x="115" y="168" width="44" height="105"/>
          <rect x="172" y="145" width="38" height="128"/>
          <rect x="222" y="185" width="42" height="88"/>
        </g>
        <rect x="14" y="14" width="572" height="372" fill="none" stroke="#accbf1" stroke-opacity="0.35" stroke-width="2"/>
        <text x="28" y="372" fill="#accbf1" font-family="Impact, sans-serif" font-size="20" letter-spacing="2" stroke="#000" stroke-width="4" paint-order="stroke">NUS SINGAPORE // AI &amp; PHYSICS</text>
      </svg>
    `),
  },

  obelisk: {
    alt: 'Stylized geometric pyramid and nocturnal stars for the Options screen',
    src: svgToDataUri(`
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 400">
        <defs>
          <linearGradient id="obBg" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#090e17"/>
            <stop offset="70%" stop-color="#22354f"/>
            <stop offset="100%" stop-color="#0e141f"/>
          </linearGradient>
        </defs>
        <rect width="400" height="400" fill="#000"/>
        <rect x="8" y="8" width="384" height="384" fill="url(#obBg)" stroke="#000" stroke-width="6"/>
        <circle cx="200" cy="120" r="64" fill="#f3b562" opacity="0.22"/>
        <polygon points="200,68 92,332 200,308" fill="#2c415e" stroke="#000" stroke-width="5" stroke-linejoin="round"/>
        <polygon points="200,68 308,332 200,308" fill="#accbf1" fill-opacity="0.7" stroke="#000" stroke-width="5" stroke-linejoin="round"/>
        <line x1="200" y1="68" x2="200" y2="308" stroke="#000" stroke-width="4"/>
        <rect x="14" y="14" width="372" height="372" fill="none" stroke="#accbf1" stroke-opacity="0.35" stroke-width="2"/>
        <text x="200" y="368" text-anchor="middle" fill="#accbf1" font-family="Impact, sans-serif" font-size="18" letter-spacing="2" stroke="#000" stroke-width="4" paint-order="stroke">MEMENTO MORI · AMOR FATI</text>
      </svg>
    `),
  },
};

// Project card 16:9 thumbnails generated cleanly as crisp themed SVGs
export function makeProjectThumb(tag, title, subtitle, accent = '#accbf1') {
  const safeTag = escXml(tag);
  const safeTitle = escXml(title);
  const safeSub = escXml(subtitle);
  return svgToDataUri(`
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 360">
      <defs>
        <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#0a0f18"/>
          <stop offset="60%" stop-color="#182436"/>
          <stop offset="100%" stop-color="#0b1017"/>
        </linearGradient>
      </defs>
      <rect width="640" height="360" fill="url(#g)"/>
      <g stroke="${accent}" stroke-opacity="0.14" stroke-width="1">
        <line x1="0" y1="72" x2="640" y2="72"/>
        <line x1="0" y1="144" x2="640" y2="144"/>
        <line x1="0" y1="216" x2="640" y2="216"/>
        <line x1="0" y1="288" x2="640" y2="288"/>
        <line x1="128" y1="0" x2="128" y2="360"/>
        <line x1="256" y1="0" x2="256" y2="360"/>
        <line x1="384" y1="0" x2="384" y2="360"/>
        <line x1="512" y1="0" x2="512" y2="360"/>
      </g>
      <rect x="20" y="20" width="600" height="320" fill="none" stroke="${accent}" stroke-opacity="0.4" stroke-width="2"/>
      <rect x="38" y="38" width="230" height="34" fill="#000" stroke="${accent}" stroke-width="2"/>
      <text x="50" y="61" fill="${accent}" font-family="Consolas, monospace" font-weight="700" font-size="15" letter-spacing="1.2">${safeTag}</text>
      <text x="38" y="196" fill="#e1e1e1" font-family="Impact, Arial Black, sans-serif" font-size="34" letter-spacing="1.2" stroke="#000" stroke-width="6" paint-order="stroke">${safeTitle}</text>
      <text x="38" y="238" fill="#accbf1" font-family="Trebuchet MS, sans-serif" font-size="18" stroke="#000" stroke-width="4" paint-order="stroke">${safeSub}</text>
      <circle cx="586" cy="55" r="8" fill="${accent}"/>
    </svg>
  `);
}

// 32x32 GTA-SA radar-style crisp icons for Stats cards
export const RADAR_ICONS = {
  cpu: `<svg aria-hidden="true" viewBox="0 0 32 32"><rect x="3" y="3" width="26" height="26" rx="3" fill="#182436" stroke="#000" stroke-width="3"/><rect x="8" y="8" width="16" height="16" fill="#accbf1" stroke="#000" stroke-width="2"/><rect x="12" y="12" width="8" height="8" fill="#182436"/></svg>`,
  atom: `<svg aria-hidden="true" viewBox="0 0 32 32"><circle cx="16" cy="16" r="13" fill="#182436" stroke="#000" stroke-width="3"/><ellipse cx="16" cy="16" rx="10" ry="4" fill="none" stroke="#accbf1" stroke-width="2" transform="rotate(30 16 16)"/><ellipse cx="16" cy="16" rx="10" ry="4" fill="none" stroke="#accbf1" stroke-width="2" transform="rotate(-30 16 16)"/><circle cx="16" cy="16" r="2.5" fill="#f3b562"/></svg>`,
  code: `<svg aria-hidden="true" viewBox="0 0 32 32"><rect x="3" y="3" width="26" height="26" rx="3" fill="#182436" stroke="#000" stroke-width="3"/><path d="M12 11 L7 16 L12 21 M20 11 L25 16 L20 21 M17 9 L15 23" fill="none" stroke="#accbf1" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
  terminal: `<svg aria-hidden="true" viewBox="0 0 32 32"><rect x="3" y="4" width="26" height="24" rx="3" fill="#101824" stroke="#000" stroke-width="3"/><path d="M8 12 L13 16 L8 20 M15 20 H23" fill="none" stroke="#f3b562" stroke-width="2.5" stroke-linecap="round"/></svg>`,
  globe: `<svg aria-hidden="true" viewBox="0 0 32 32"><circle cx="16" cy="16" r="13" fill="#182436" stroke="#000" stroke-width="3"/><ellipse cx="16" cy="16" rx="6" ry="12" fill="none" stroke="#accbf1" stroke-width="2"/><line x1="4" y1="16" x2="28" y2="16" stroke="#accbf1" stroke-width="2"/></svg>`,
  trophy: `<svg aria-hidden="true" viewBox="0 0 32 32"><rect x="3" y="3" width="26" height="26" rx="3" fill="#182436" stroke="#000" stroke-width="3"/><path d="M10 8 H22 V14 C22 18 19 20 16 20 C13 20 10 18 10 14 Z" fill="#f3b562" stroke="#000" stroke-width="1.8"/><path d="M16 20 V24 M11 24 H21" stroke="#f3b562" stroke-width="2.4" stroke-linecap="round"/></svg>`,
  crosshair: `<svg aria-hidden="true" viewBox="0 0 32 32"><circle cx="16" cy="16" r="13" fill="#182436" stroke="#000" stroke-width="3"/><circle cx="16" cy="16" r="7" fill="none" stroke="#accbf1" stroke-width="2"/><line x1="16" y1="5" x2="16" y2="27" stroke="#f3b562" stroke-width="2"/><line x1="5" y1="16" x2="27" y2="16" stroke="#f3b562" stroke-width="2"/></svg>`,
  star: `<svg aria-hidden="true" viewBox="0 0 32 32"><rect x="3" y="3" width="26" height="26" rx="3" fill="#182436" stroke="#000" stroke-width="3"/><polygon points="16,6 19,12.5 26,13.3 20.8,18 22.2,25 16,21.4 9.8,25 11.2,18 6,13.3 13,12.5" fill="#accbf1" stroke="#000" stroke-width="1.5"/></svg>`,
};

export const LINK_ICONS = {
  github: `<svg aria-hidden="true" viewBox="0 0 24 24" fill="currentColor"><path d="M12 .5C5.65.5.5 5.65.5 12c0 5.09 3.29 9.4 7.86 10.93.58.1.79-.25.79-.56v-2.02c-3.2.7-3.88-1.38-3.88-1.38-.52-1.33-1.28-1.68-1.28-1.68-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.7 1.26 3.36.96.1-.75.4-1.26.73-1.55-2.55-.29-5.24-1.28-5.24-5.69 0-1.26.45-2.29 1.19-3.1-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.18 1.18a11.05 11.05 0 0 1 5.8 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.12 3.05.74.81 1.18 1.84 1.18 3.1 0 4.42-2.69 5.39-5.26 5.68.42.36.78 1.06.78 2.14v3.17c0 .31.21.67.8.56A11.51 11.51 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z"/></svg>`,
  web: `<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><circle cx="12" cy="12" r="9.5"/><ellipse cx="12" cy="12" rx="4.2" ry="9.5"/><line x1="2.5" y1="12" x2="21.5" y2="12"/></svg>`,
  x: `<svg aria-hidden="true" viewBox="0 0 24 24" fill="currentColor"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>`,
  spark: `<svg aria-hidden="true" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2 L14.8 9.2 L22 12 L14.8 14.8 L12 22 L9.2 14.8 L2 12 L9.2 9.2 Z"/></svg>`,
  code: `<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"><polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/></svg>`,
};
