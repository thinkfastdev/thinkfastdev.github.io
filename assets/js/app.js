import { ARTWORKS, RADAR_ICONS, LINK_ICONS } from './art.js';
import { PROJECTS, I18N } from './data.js';
import { sfx } from './sfx.js';

const STORAGE_LANG = 'thinkfast.lang';
const VALID_ROUTES = new Set([
  'home',
  'mission',
  'briefing',
  'experience',
  'stats',
  'projects',
  'arsenal',
  'interests',
  'network',
  'options',
]);

const state = {
  lang: readLang(),
  route: parseHashRoute(),
  expTrack: 'all',
  projFilter: 'all',
  arsenalMode: 'systems',
  interestFilter: 'all',
  lightboxIndex: 0,
  splashReady: false,
  splashDismissed: false,
  passedTimer: null,
};

function readLang() {
  try {
    const saved = localStorage.getItem(STORAGE_LANG);
    if (saved === 'en' || saved === 'tr') return saved;
  } catch {
    // ignore storage errors
  }
  return 'en';
}

function setLang(nextLang) {
  if (nextLang !== 'en' && nextLang !== 'tr') return;
  state.lang = nextLang;
  document.documentElement.lang = nextLang;
  try {
    localStorage.setItem(STORAGE_LANG, nextLang);
  } catch {
    // ignore storage errors
  }
  renderAll();
}

function parseHashRoute() {
  const raw = window.location.hash.replace(/^#\/?/, '').trim().toLowerCase();
  if (!raw) return 'home';
  return VALID_ROUTES.has(raw) ? raw : 'home';
}

function navigate(route, playSfx = true) {
  const target = VALID_ROUTES.has(route) ? route : 'home';
  if (playSfx) {
    if (target === 'home') sfx.back();
    else sfx.select();
  }
  const targetHash = target === 'home' ? '#/' : `#/${target}`;
  if (window.location.hash !== targetHash) {
    window.location.hash = targetHash;
  } else {
    state.route = target;
    renderScreen(true);
  }
}

function escapeHtml(str) {
  return String(str)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;');
}

/* ==========================================================================
   Splash Screen Logic
   ========================================================================== */

const splashEl = document.getElementById('splash');
const splashArtEl = document.getElementById('splash-art');
const splashTipLabelEl = document.getElementById('splash-tip-label');
const splashTipBodyEl = document.getElementById('splash-tip-body');
const splashBarLabelEl = document.getElementById('splash-bar-label');
const splashPressEl = document.getElementById('splash-press');
const splashFillEl = document.getElementById('splash-bar-fill');

function initSplash(replay = false) {
  const dict = I18N[state.lang];
  const artKeys = Object.keys(ARTWORKS);
  const chosenArt = ARTWORKS[artKeys[Math.floor(Math.random() * artKeys.length)]];
  const chosenTip = dict.splash.tips[Math.floor(Math.random() * dict.splash.tips.length)];

  splashArtEl.src = chosenArt.src;
  splashArtEl.alt = '';
  splashTipLabelEl.textContent = dict.splash.tipLabel;
  splashTipBodyEl.textContent = chosenTip;
  splashBarLabelEl.textContent = dict.splash.loading;
  splashPressEl.textContent = dict.splash.pressAnyKey;
  splashPressEl.classList.remove('is-ready');

  if (replay) {
    state.splashDismissed = false;
    state.splashReady = false;
    splashEl.hidden = false;
    splashEl.classList.remove('is-leaving');
    splashFillEl.style.animation = 'none';
    // Trigger reflow to restart progress bar animation
    void splashFillEl.offsetWidth;
    splashFillEl.style.animation = '';
  }

  setTimeout(() => {
    state.splashReady = true;
    splashPressEl.classList.add('is-ready');
  }, 650);
}

function dismissSplash() {
  if (state.splashDismissed) return;
  state.splashDismissed = true;
  sfx.start();
  splashEl.classList.add('is-leaving');

  const finish = () => {
    splashEl.hidden = true;
    splashEl.classList.remove('is-leaving');
    focusInitialElement();
  };

  if (splashEl.getAnimations().length === 0) {
    finish();
  } else {
    splashEl.addEventListener('transitionend', finish, { once: true });
    setTimeout(finish, 450);
  }
}

splashEl.addEventListener('click', dismissSplash);

/* ==========================================================================
   Mission Passed Banner
   ========================================================================== */

const passedEl = document.getElementById('mission-passed');
const passedTitleEl = document.getElementById('passed-title');
const passedSubEl = document.getElementById('passed-sub');

function triggerMissionPassed() {
  const dict = I18N[state.lang];
  sfx.mission();
  if (navigator.clipboard?.writeText) {
    navigator.clipboard.writeText('https://github.com/thinkfastdev').catch(() => {});
  }
  passedTitleEl.textContent = dict.passed.title;
  passedSubEl.textContent = dict.passed.sub;
  passedEl.hidden = false;
  clearTimeout(state.passedTimer);
  state.passedTimer = setTimeout(() => {
    passedEl.hidden = true;
  }, 3600);
}

/* ==========================================================================
   Renderers for All 10 GTA Pause-Menu Screens
   ========================================================================== */

const mainEl = document.getElementById('main-content');
const footerEl = document.getElementById('site-footer');
const helperEl = document.getElementById('hud-helper');

function updateHelper(kind = 'select') {
  const dict = I18N[state.lang].helper;
  helperEl.textContent = dict[kind] || dict.select;
}

function renderFooter() {
  const f = I18N[state.lang].footer;
  footerEl.innerHTML = `
    <p>${escapeHtml(f.about)}</p>
    <p>
      ${escapeHtml(f.creditPrefix)}<a href="https://karimov-akbar.github.io/sa-coop-landing/" target="_blank" rel="noopener noreferrer">${escapeHtml(f.creditSiteLabel)}</a>${escapeHtml(f.creditBy)}<a href="https://github.com/Karimov-Akbar" target="_blank" rel="noopener noreferrer">${escapeHtml(f.creditAuthorLabel)}</a>
      (<a href="https://github.com/Karimov-Akbar/sa-coop-landing" target="_blank" rel="noopener noreferrer">${escapeHtml(f.creditRepoLabel)}</a>).
    </p>
    <p>${escapeHtml(f.homage)}</p>
    <p class="footer__ver">${escapeHtml(f.version)}</p>
  `;
}

function renderBackButton(dict) {
  return `
    <div class="screen__back-wrap">
      <a href="#/" class="mi" data-helper="back" data-nav="home">
        <span class="mi__label">${escapeHtml(dict.common.back)}</span>
      </a>
    </div>
  `;
}

function renderHomeScreen(dict) {
  const art = ARTWORKS.istanbul;
  const itemsHtml = dict.menu.items
    .map(
      (item) => `
      <li>
        <a href="#/${item.route}" class="mi" data-nav="${item.route}" data-helper="select">
          <span class="mi__label">${escapeHtml(item.label)}</span>
        </a>
      </li>`
    )
    .join('');

  return `
    <div class="screen">
      <img class="screen__art screen__art--right" src="${art.src}" alt="${escapeHtml(art.alt)}" width="600" height="400">
      <div class="screen__head screen__head--home">
        <h1 class="brand-logo">thinkfast</h1>
        <p class="brand-sub edge">${escapeHtml(dict.menu.subtitle)}</p>
      </div>
      <div class="main-menu-wrap">
        <div class="lang-bar" role="group" aria-label="Language" data-axis="x">
          <button type="button" class="lang-btn edge" data-set-lang="en" data-helper="adjust" aria-pressed="${state.lang === 'en'}">EN</button>
          <button type="button" class="lang-btn edge" data-set-lang="tr" data-helper="adjust" aria-pressed="${state.lang === 'tr'}">TR</button>
        </div>
        <nav aria-label="Main Menu">
          <ul class="main-menu-list">
            ${itemsHtml}
          </ul>
        </nav>
      </div>
    </div>
  `;
}

function renderMissionScreen(dict) {
  const m = dict.mission;
  const art = ARTWORKS.esports;
  const factsHtml = m.facts
    .map(
      ([k, v]) => `
      <div>
        <span class="dossier__item-label">${escapeHtml(k)}</span>
        <span class="dossier__item-val">${escapeHtml(v)}</span>
      </div>`
    )
    .join('');

  return `
    <div class="screen">
      <img class="screen__art screen__art--right" src="${art.src}" alt="${escapeHtml(art.alt)}" width="600" height="400">
      <div class="screen__head">
        <h1 class="screen__title" tabindex="-1">${escapeHtml(m.title)}</h1>
        <p class="screen__sub edge">${escapeHtml(m.sub)}</p>
      </div>
      <div class="screen__body">
        <div class="prose">
          <p>${escapeHtml(m.intro)}</p>
        </div>

        <div class="links-list">
          <button type="button" class="mi mi--row" id="btn-deploy-contact" data-helper="select">
            <span class="mi__label">${escapeHtml(m.copyAction)}</span>
            <span class="mi__value">${escapeHtml(m.copyValue)}</span>
          </button>
          <a href="https://thinkfast.nekoweb.org/" target="_blank" rel="noopener noreferrer" class="mi mi--row" data-mission-link data-helper="select">
            <span class="mi__label">${escapeHtml(m.nekowebAction)}</span>
            <span class="mi__value">${escapeHtml(m.nekowebValue)}</span>
          </a>
          <a href="https://github.com/thinkfastdev" target="_blank" rel="noopener noreferrer" class="mi mi--row" data-helper="select">
            <span class="mi__label">${escapeHtml(m.githubAction)}</span>
            <span class="mi__value">${escapeHtml(m.githubValue)}</span>
          </a>
          <a href="https://x.com/thinkfastcs" target="_blank" rel="noopener noreferrer" class="mi mi--row" data-helper="select">
            <span class="mi__label">${escapeHtml(m.twitterAction)}</span>
            <span class="mi__value">${escapeHtml(m.twitterValue)}</span>
          </a>
        </div>

        <section class="dossier" aria-labelledby="dossier-heading">
          <h2 id="dossier-heading" class="dossier__title edge">${escapeHtml(m.cardTitle)}</h2>
          <div class="dossier__grid">${factsHtml}</div>
          <span class="dossier__item-label">${escapeHtml(m.fingerprintLabel)}</span>
          <code class="dossier__hash">${escapeHtml(m.fingerprint)}</code>
        </section>

        <ul class="notes">
          ${m.notes.map((n) => `<li>${escapeHtml(n)}</li>`).join('')}
        </ul>

        ${renderBackButton(dict)}
      </div>
    </div>
  `;
}

function renderBriefingScreen(dict) {
  const b = dict.briefing;
  const art = ARTWORKS.singapore;
  return `
    <div class="screen">
      <img class="screen__art screen__art--right" src="${art.src}" alt="${escapeHtml(art.alt)}" width="600" height="400">
      <div class="screen__head">
        <h1 class="screen__title" tabindex="-1">${escapeHtml(b.title)}</h1>
        <p class="screen__sub edge">${escapeHtml(b.sub)}</p>
      </div>
      <div class="screen__body">
        <div class="prose">
          ${b.paragraphs.map((p) => `<p>${escapeHtml(p)}</p>`).join('')}
        </div>
        <h2 class="visually-hidden">${escapeHtml(b.factsTitle)}</h2>
        <dl class="facts">
          ${b.facts.map(([dt, dd]) => `<dt>${escapeHtml(dt)}</dt><dd>${escapeHtml(dd)}</dd>`).join('')}
        </dl>
        ${renderBackButton(dict)}
      </div>
    </div>
  `;
}

function renderExperienceScreen(dict) {
  const e = dict.experience;
  const art = ARTWORKS.cern;
  const currentTrackObj = e.tracks.find((t) => t.id === state.expTrack) || e.tracks[0];
  const visibleItems = e.items.filter((it) => state.expTrack === 'all' || it.track === state.expTrack);

  return `
    <div class="screen">
      <img class="screen__art screen__art--right" src="${art.src}" alt="${escapeHtml(art.alt)}" width="600" height="400">
      <div class="screen__head">
        <h1 class="screen__title" tabindex="-1">${escapeHtml(e.title)}</h1>
        <p class="screen__sub edge">${escapeHtml(e.sub)}</p>
      </div>
      <div class="screen__body">
        <div style="max-inline-size: 56rem;">
          <button type="button" class="mi mi--row mi--small" data-cycle="expTrack" data-axis="x" data-helper="adjust">
            <span class="mi__label">${escapeHtml(dict.common.filter)}</span>
            <span class="mi__value">◂ ${escapeHtml(currentTrackObj.label)} ▸</span>
          </button>
        </div>

        <div class="accordion-list">
          ${visibleItems
            .map(
              (item, idx) => `
            <details class="acc-item" ${idx === 0 ? 'open' : ''}>
              <summary>
                <span class="acc-summary-left">${escapeHtml(item.slot)}</span>
                <span class="acc-meta">${escapeHtml(item.meta)}</span>
              </summary>
              <div class="acc-body">
                <p class="acc-org">${escapeHtml(item.org)}</p>
                <ul>
                  ${item.points.map((pt) => `<li>${escapeHtml(pt)}</li>`).join('')}
                </ul>
              </div>
            </details>`
            )
            .join('')}
        </div>

        ${renderBackButton(dict)}
      </div>
    </div>
  `;
}

function renderStatsScreen(dict) {
  const s = dict.stats;
  const art = ARTWORKS.cern;
  return `
    <div class="screen">
      <img class="screen__art screen__art--right" src="${art.src}" alt="${escapeHtml(art.alt)}" width="600" height="400">
      <div class="screen__head">
        <h1 class="screen__title" tabindex="-1">${escapeHtml(s.title)}</h1>
        <p class="screen__sub edge">${escapeHtml(s.sub)}</p>
      </div>
      <div class="screen__body">
        <div class="stats-grid">
          ${s.cards
            .map(
              (c) => `
            <article class="stat-card">
              <div class="stat-card__top">
                <span class="stat-card__icon">${RADAR_ICONS[c.icon] || RADAR_ICONS.star}</span>
                <h2 class="stat-card__title edge">${escapeHtml(c.title)}</h2>
              </div>
              <p class="stat-card__body">${escapeHtml(c.body)}</p>
              <div class="stat-card__foot">
                <span class="stat-card__label">${escapeHtml(c.label)}</span>
                <span class="stat-card__val">${escapeHtml(c.value)}</span>
              </div>
            </article>`
            )
            .join('')}
        </div>
        ${renderBackButton(dict)}
      </div>
    </div>
  `;
}

function renderProjectsScreen(dict) {
  const p = dict.projectsScreen;
  const art = ARTWORKS.aerospace;
  const activeFilter = p.filters.find((f) => f.id === state.projFilter) || p.filters[0];
  const filtered = PROJECTS.map((proj, idx) => ({ proj, idx })).filter(
    ({ proj }) => state.projFilter === 'all' || proj.category === state.projFilter
  );

  return `
    <div class="screen">
      <img class="screen__art screen__art--right" src="${art.src}" alt="${escapeHtml(art.alt)}" width="600" height="400">
      <div class="screen__head">
        <h1 class="screen__title" tabindex="-1">${escapeHtml(p.title)}</h1>
        <p class="screen__sub edge">${escapeHtml(p.sub)}</p>
      </div>
      <div class="screen__body">
        <div style="max-inline-size: 56rem;">
          <button type="button" class="mi mi--row mi--small" data-cycle="projFilter" data-axis="x" data-helper="adjust">
            <span class="mi__label">${escapeHtml(dict.common.filter)}</span>
            <span class="mi__value">◂ ${escapeHtml(activeFilter.label)} ▸</span>
          </button>
        </div>

        <div class="gallery-grid">
          ${filtered
            .map(({ proj, idx }) => {
              const copy = proj[state.lang];
              return `
                <button type="button" class="shot-card" data-open-project="${idx}" data-helper="select">
                  <img class="shot-card__img" src="${proj.thumb}" alt="" width="640" height="360" loading="lazy">
                  <span class="shot-card__info">
                    <span class="shot-card__code">${escapeHtml(proj.code)}</span>
                    <span class="shot-card__title edge">${escapeHtml(proj.title)}</span>
                    <span class="shot-card__desc">${escapeHtml(copy.subtitle)}</span>
                  </span>
                </button>`;
            })
            .join('')}
        </div>

        ${renderBackButton(dict)}
      </div>
    </div>
  `;
}

function renderArsenalScreen(dict) {
  const a = dict.arsenal;
  const art = ARTWORKS.aerospace;
  const modeObj = a.modes.find((m) => m.id === state.arsenalMode) || a.modes[0];
  const steps = a.lists[state.arsenalMode] || a.lists.systems;

  return `
    <div class="screen">
      <img class="screen__art screen__art--right" src="${art.src}" alt="${escapeHtml(art.alt)}" width="600" height="400">
      <div class="screen__head">
        <h1 class="screen__title" tabindex="-1">${escapeHtml(a.title)}</h1>
        <p class="screen__sub edge">${escapeHtml(a.sub)}</p>
      </div>
      <div class="screen__body">
        <div style="max-inline-size: 54rem;">
          <button type="button" class="mi mi--row mi--small" data-cycle="arsenalMode" data-axis="x" data-helper="adjust">
            <span class="mi__label">${escapeHtml(dict.common.filter)}</span>
            <span class="mi__value">◂ ${escapeHtml(modeObj.label)} ▸</span>
          </button>
        </div>

        <ol class="steps-list">
          ${steps
            .map(
              (st, i) => `
            <li class="steps-item">
              <span class="steps-num edge">0${i + 1}</span>
              <div>
                <h2 class="steps-title edge">${escapeHtml(st.title)}</h2>
                <p class="steps-text">${st.html}</p>
              </div>
            </li>`
            )
            .join('')}
        </ol>

        <ul class="notes">
          ${a.notes.map((n) => `<li>${escapeHtml(n)}</li>`).join('')}
        </ul>

        ${renderBackButton(dict)}
      </div>
    </div>
  `;
}

function renderInterestsScreen(dict) {
  const intr = dict.interests;
  const art = ARTWORKS.istanbul;
  const filterObj = intr.filters.find((f) => f.id === state.interestFilter) || intr.filters[0];
  const items = intr.items.filter((i) => state.interestFilter === 'all' || i.cat === state.interestFilter);

  return `
    <div class="screen">
      <img class="screen__art screen__art--right" src="${art.src}" alt="${escapeHtml(art.alt)}" width="600" height="400">
      <div class="screen__head">
        <h1 class="screen__title" tabindex="-1">${escapeHtml(intr.title)}</h1>
        <p class="screen__sub edge">${escapeHtml(intr.sub)}</p>
      </div>
      <div class="screen__body">
        <div style="max-inline-size: 56rem;">
          <button type="button" class="mi mi--row mi--small" data-cycle="interestFilter" data-axis="x" data-helper="adjust">
            <span class="mi__label">${escapeHtml(dict.common.filter)}</span>
            <span class="mi__value">◂ ${escapeHtml(filterObj.label)} ▸</span>
          </button>
        </div>

        <div class="accordion-list">
          ${items
            .map(
              (item, idx) => `
            <details class="acc-item" ${idx < 2 ? 'open' : ''}>
              <summary>
                <span class="acc-summary-left">${escapeHtml(item.q)}</span>
              </summary>
              <div class="acc-body">
                <p style="margin:0;">${escapeHtml(item.a)}</p>
              </div>
            </details>`
            )
            .join('')}
        </div>

        ${renderBackButton(dict)}
      </div>
    </div>
  `;
}

function renderNetworkScreen(dict) {
  const net = dict.network;
  const art = ARTWORKS.istanbul;
  return `
    <div class="screen">
      <img class="screen__art screen__art--right" src="${art.src}" alt="${escapeHtml(art.alt)}" width="600" height="400">
      <div class="screen__head">
        <h1 class="screen__title" tabindex="-1">${escapeHtml(net.title)}</h1>
        <p class="screen__sub edge">${escapeHtml(net.sub)}</p>
      </div>
      <div class="screen__body">
        <div class="links-list">
          ${net.links
            .map(
              (lnk) => `
            <div class="link-entry">
              <a href="${escapeHtml(lnk.href)}" target="_blank" rel="noopener noreferrer" class="mi mi--row mi--small" data-helper="select">
                <span class="mi__label">${escapeHtml(lnk.label)}</span>
                <span class="mi__value">
                  <span class="link-icon">${LINK_ICONS[lnk.icon] || LINK_ICONS.web}</span>
                </span>
              </a>
              <p class="link-desc">${escapeHtml(lnk.desc)}</p>
            </div>`
            )
            .join('')}
        </div>

        ${renderBackButton(dict)}
      </div>
    </div>
  `;
}

function renderOptionsScreen(dict) {
  const o = dict.options;
  const art = ARTWORKS.obelisk;
  const activeBars = Math.round((sfx.volume / 100) * 16);
  const barsHtml = Array.from({ length: 16 }, (_, idx) => {
    const heightPct = 20 + idx * 5;
    const isOn = sfx.enabled && idx < activeBars;
    return `<i data-bar-index="${idx + 1}" class="${isOn ? 'is-on' : ''}" style="block-size:${heightPct}%"></i>`;
  }).join('');

  return `
    <div class="screen">
      <img class="screen__art screen__art--center" src="${art.src}" alt="${escapeHtml(art.alt)}" width="400" height="400">
      <div class="settings-wrap">
        <h1 class="screen__title" tabindex="-1" style="text-align:center; margin-block-end: 20px;">${escapeHtml(o.title)}</h1>

        <button type="button" class="mi mi--row mi--small" id="opt-sfx-toggle" data-axis="x" data-helper="adjust" aria-pressed="${sfx.enabled}">
          <span class="mi__label">${escapeHtml(o.sfx)}</span>
          <span class="mi__value">${sfx.enabled ? escapeHtml(o.on) : escapeHtml(o.off)}</span>
        </button>

        <div
          class="mi mi--row mi--small"
          id="opt-volume-slider"
          role="slider"
          tabindex="0"
          aria-label="${escapeHtml(o.volume)}"
          aria-valuemin="0"
          aria-valuemax="100"
          aria-valuenow="${sfx.volume}"
          data-axis="x"
          data-helper="adjust"
        >
          <span class="mi__label">${escapeHtml(o.volume)}</span>
          <span class="mi__value">
            <span class="bars" aria-hidden="true">${barsHtml}</span>
          </span>
        </div>

        <button type="button" class="mi mi--row mi--small" id="opt-lang-toggle" data-axis="x" data-helper="adjust">
          <span class="mi__label">${escapeHtml(o.language)}</span>
          <span class="mi__value">◂ ${escapeHtml(dict.langName)} ▸</span>
        </button>

        <button type="button" class="mi mi--row mi--small" id="opt-replay-splash" data-helper="select">
          <span class="mi__label">${escapeHtml(o.replay)}</span>
          <span class="mi__value">${escapeHtml(o.replayTrigger)}</span>
        </button>

        <div style="text-align:center;">
          ${renderBackButton(dict)}
        </div>
      </div>
    </div>
  `;
}

function renderScreen(moveFocus = false) {
  const dict = I18N[state.lang];
  document.title = dict.docTitles[state.route] || dict.docTitles.home;

  switch (state.route) {
    case 'mission':
      mainEl.innerHTML = renderMissionScreen(dict);
      break;
    case 'briefing':
      mainEl.innerHTML = renderBriefingScreen(dict);
      break;
    case 'experience':
      mainEl.innerHTML = renderExperienceScreen(dict);
      break;
    case 'stats':
      mainEl.innerHTML = renderStatsScreen(dict);
      break;
    case 'projects':
      mainEl.innerHTML = renderProjectsScreen(dict);
      break;
    case 'arsenal':
      mainEl.innerHTML = renderArsenalScreen(dict);
      break;
    case 'interests':
      mainEl.innerHTML = renderInterestsScreen(dict);
      break;
    case 'network':
      mainEl.innerHTML = renderNetworkScreen(dict);
      break;
    case 'options':
      mainEl.innerHTML = renderOptionsScreen(dict);
      break;
    default:
      mainEl.innerHTML = renderHomeScreen(dict);
      break;
  }

  updateHelper('select');
  if (moveFocus && state.splashDismissed) {
    window.scrollTo({ top: 0, behavior: 'instant' });
    focusInitialElement();
  }
}

function renderAll() {
  renderScreen(false);
  renderFooter();
  syncLightboxLabels();
}

function focusInitialElement() {
  if (state.route === 'home') {
    const firstMenu = mainEl.querySelector('.main-menu-list .mi');
    firstMenu?.focus();
  } else {
    const heading = mainEl.querySelector('h1[tabindex="-1"]');
    heading?.focus({ preventScroll: true });
  }
}

/* ==========================================================================
   Project Lightbox Modal (<dialog closedby="any">)
   ========================================================================== */

const lightboxEl = document.getElementById('project-lightbox');
const lbImg = document.getElementById('lightbox-img');
const lbTitle = document.getElementById('lightbox-title');
const lbCount = document.getElementById('lightbox-count');
const lbSub = document.getElementById('lightbox-sub');
const lbSummary = document.getElementById('lightbox-summary');
const lbDetails = document.getElementById('lightbox-details');
const lbTags = document.getElementById('lightbox-tags');
const lbLinkWrap = document.getElementById('lightbox-link-wrap');
const lbPrevBtn = document.getElementById('lightbox-prev');
const lbNextBtn = document.getElementById('lightbox-next');

function syncLightboxLabels() {
  const c = I18N[state.lang].common;
  document.getElementById('lightbox-prev-label').textContent = c.prev;
  document.getElementById('lightbox-close-label').textContent = c.close;
  document.getElementById('lightbox-next-label').textContent = c.next;
}

function populateLightbox(index) {
  const total = PROJECTS.length;
  state.lightboxIndex = ((index % total) + total) % total;
  const proj = PROJECTS[state.lightboxIndex];
  const copy = proj[state.lang];

  lbImg.src = proj.thumb;
  lbImg.alt = `${proj.title} — ${copy.subtitle}`;
  lbTitle.textContent = proj.title;
  lbCount.textContent = `${state.lightboxIndex + 1} / ${total}`;
  lbSub.textContent = copy.subtitle;
  lbSummary.textContent = copy.summary;
  lbDetails.innerHTML = copy.details.map((d) => `<li>${escapeHtml(d)}</li>`).join('');
  lbTags.innerHTML = copy.stack.map((s) => `<code>${escapeHtml(s)}</code>`).join('');
  lbLinkWrap.innerHTML = `<a href="${escapeHtml(copy.link)}" target="_blank" rel="noopener noreferrer">${escapeHtml(copy.linkLabel)} ↗</a>`;
}

function openProjectModal(index) {
  sfx.select();
  populateLightbox(index);
  if (!lightboxEl.open) {
    lightboxEl.showModal();
  }
}

lbPrevBtn.addEventListener('click', () => {
  sfx.adjust();
  populateLightbox(state.lightboxIndex - 1);
});

lbNextBtn.addEventListener('click', () => {
  sfx.adjust();
  populateLightbox(state.lightboxIndex + 1);
});

lightboxEl.addEventListener('close', () => {
  lightboxEl.returnValue = '';
  sfx.back();
});

// Fallback for browsers where <dialog closedby="any"> is not yet supported (e.g. Safari)
if (!('closedBy' in HTMLDialogElement.prototype)) {
  const outside = (e, dialog) => {
    const r = dialog.getBoundingClientRect();
    return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
  };
  let pressedOutside = false;
  lightboxEl.addEventListener('pointerdown', (e) => {
    pressedOutside = outside(e, lightboxEl);
  });
  lightboxEl.addEventListener('pointerup', (e) => {
    if (pressedOutside && outside(e, lightboxEl)) lightboxEl.close();
  });
}

/* ==========================================================================
   Delegated UI Interactions & GTA Keyboard Navigation
   ========================================================================== */

function cycleFilter(kind, dir = 1) {
  const dict = I18N[state.lang];
  sfx.adjust();

  const stepList = (list, current) => {
    const idx = list.findIndex((x) => x.id === current);
    const next = ((idx + dir) % list.length + list.length) % list.length;
    return list[next].id;
  };

  if (kind === 'expTrack') {
    state.expTrack = stepList(dict.experience.tracks, state.expTrack);
  } else if (kind === 'projFilter') {
    state.projFilter = stepList(dict.projectsScreen.filters, state.projFilter);
  } else if (kind === 'arsenalMode') {
    state.arsenalMode = stepList(dict.arsenal.modes, state.arsenalMode);
  } else if (kind === 'interestFilter') {
    state.interestFilter = stepList(dict.interests.filters, state.interestFilter);
  }

  renderScreen(false);
  mainEl.querySelector(`[data-cycle="${kind}"]`)?.focus();
}

mainEl.addEventListener('click', (e) => {
  const langBtn = e.target.closest('[data-set-lang]');
  if (langBtn) {
    sfx.adjust();
    setLang(langBtn.getAttribute('data-set-lang'));
    mainEl.querySelector(`[data-set-lang="${state.lang}"]`)?.focus();
    return;
  }

  const navLink = e.target.closest('[data-nav]');
  if (navLink) {
    const target = navLink.getAttribute('data-nav');
    if (target === 'home') sfx.back();
    else sfx.select();
    return;
  }

  if (e.target.closest('#btn-deploy-contact')) {
    triggerMissionPassed();
    return;
  }

  if (e.target.closest('[data-mission-link]')) {
    sfx.select();
    return;
  }

  const cycleBtn = e.target.closest('[data-cycle]');
  if (cycleBtn) {
    cycleFilter(cycleBtn.getAttribute('data-cycle'), 1);
    return;
  }

  const projCard = e.target.closest('[data-open-project]');
  if (projCard) {
    openProjectModal(Number(projCard.getAttribute('data-open-project')));
    return;
  }

  if (e.target.closest('#opt-sfx-toggle')) {
    const next = !sfx.enabled;
    sfx.setEnabled(next);
    if (next) sfx.select();
    renderScreen(false);
    document.getElementById('opt-sfx-toggle')?.focus();
    return;
  }

  const barsWrap = e.target.closest('.bars');
  if (barsWrap) {
    const rect = barsWrap.getBoundingClientRect();
    const ratio = Math.max(0, Math.min(1, (e.clientX - rect.left) / Math.max(1, rect.width)));
    sfx.setEnabled(true);
    sfx.setVolume(Math.round(ratio * 100));
    sfx.adjust();
    renderScreen(false);
    document.getElementById('opt-volume-slider')?.focus();
    return;
  }

  if (e.target.closest('#opt-volume-slider')) {
    sfx.setEnabled(true);
    sfx.setVolume(((sfx.volume + 12) % 106));
    sfx.adjust();
    renderScreen(false);
    document.getElementById('opt-volume-slider')?.focus();
    return;
  }

  if (e.target.closest('#opt-lang-toggle')) {
    sfx.adjust();
    setLang(state.lang === 'en' ? 'tr' : 'en');
    document.getElementById('opt-lang-toggle')?.focus();
    return;
  }

  if (e.target.closest('#opt-replay-splash')) {
    sfx.select();
    initSplash(true);
    return;
  }
});

// Sound + HUD helper updates on pointer hover / keyboard focus
mainEl.addEventListener('pointerover', (e) => {
  const item = e.target.closest('.mi, .shot-card, .lang-btn');
  if (!item || item.contains(e.relatedTarget)) return;
  sfx.highlight();
  updateHelper(item.getAttribute('data-helper') || 'select');
});

mainEl.addEventListener('focusin', (e) => {
  const item = e.target.closest('.mi, .shot-card, .lang-btn');
  if (!item) return;
  updateHelper(item.getAttribute('data-helper') || 'select');
});

// Global GTA: San Andreas keyboard controls
document.addEventListener('keydown', (e) => {
  if (!state.splashDismissed) {
    if (e.key !== 'Tab' && e.key !== 'Shift') {
      e.preventDefault();
      dismissSplash();
    }
    return;
  }

  // Lightbox arrow shortcuts when modal is open
  if (lightboxEl.open) {
    if (e.key === 'ArrowLeft') {
      e.preventDefault();
      sfx.adjust();
      populateLightbox(state.lightboxIndex - 1);
    } else if (e.key === 'ArrowRight') {
      e.preventDefault();
      sfx.adjust();
      populateLightbox(state.lightboxIndex + 1);
    }
    return;
  }

  // Esc or Backspace returns to Main Menu from sub-screens
  if ((e.key === 'Escape' || e.key === 'Backspace') && state.route !== 'home') {
    e.preventDefault();
    navigate('home', true);
    return;
  }

  const active = document.activeElement;

  // Horizontal adjustments (Left / Right)
  if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') {
    const dir = e.key === 'ArrowRight' ? 1 : -1;

    if (active?.id === 'opt-volume-slider') {
      e.preventDefault();
      sfx.setEnabled(true);
      sfx.setVolume(sfx.volume + dir * 6);
      sfx.adjust();
      renderScreen(false);
      document.getElementById('opt-volume-slider')?.focus();
      return;
    }

    if (active?.id === 'opt-sfx-toggle') {
      e.preventDefault();
      sfx.setEnabled(!sfx.enabled);
      if (sfx.enabled) sfx.adjust();
      renderScreen(false);
      document.getElementById('opt-sfx-toggle')?.focus();
      return;
    }

    if (active?.id === 'opt-lang-toggle' || active?.hasAttribute('data-set-lang')) {
      e.preventDefault();
      sfx.adjust();
      const next = state.lang === 'en' ? 'tr' : 'en';
      const restoreSelector = active.id ? `#${active.id}` : `[data-set-lang="${next}"]`;
      setLang(next);
      document.querySelector(restoreSelector)?.focus();
      return;
    }

    if (active?.hasAttribute('data-cycle')) {
      e.preventDefault();
      cycleFilter(active.getAttribute('data-cycle'), dir);
      return;
    }
  }

  // Vertical menu navigation (ArrowUp / ArrowDown) across primary menu controls
  if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
    // Do not hijack ArrowUp/ArrowDown inside <details> accordions (per accessibility guidance)
    if (active?.closest('details')) return;

    const items = Array.from(mainEl.querySelectorAll('.mi, .shot-card')).filter(
      (el) => el.offsetParent !== null
    );
    if (items.length === 0) return;

    e.preventDefault();
    const curIdx = items.indexOf(active);
    const delta = e.key === 'ArrowDown' ? 1 : -1;
    const nextIdx =
      curIdx === -1
        ? delta > 0
          ? 0
          : items.length - 1
        : ((curIdx + delta) % items.length + items.length) % items.length;
    sfx.highlight();
    items[nextIdx].focus();
  }
});

window.addEventListener('hashchange', () => {
  state.route = parseHashRoute();
  renderScreen(true);
});

// Boot application
document.documentElement.lang = state.lang;
initSplash(false);
renderAll();
