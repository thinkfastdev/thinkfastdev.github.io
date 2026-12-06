# thinkfast — Yağız Efe Yıldırım Portfolio

A bilingual (**English / Türkçe**) interactive personal website and engineering dossier for **Yağız Efe Yıldırım** (`thinkfast` / `thinkfastdev` / `thinkAI`), styled after a classic *Grand Theft Auto: San Andreas* pause menu with zero runtime dependencies and instant **GitHub Pages** deployment.

---

## Credits & Attribution

- **Original Website Concept & UI Layout:** Full credit and thanks to **Akbar Karimov** ([@Karimov-Akbar](https://github.com/Karimov-Akbar)) for creating [**SA:COOP Landing**](https://karimov-akbar.github.io/sa-coop-landing/) ([source repository](https://github.com/Karimov-Akbar/sa-coop-landing)), which directly inspired this site's screen architecture, menu navigation flow, color tokens, and retro interaction design.
- **Visual Homage:** The pause-menu layout, 8-direction hard pixel outlines, crosshair selector, and *Mission Passed!* banner pay homage to *Grand Theft Auto: San Andreas* (Rockstar North / Rockstar Games).
- **Clean-Room Assets:** All source code, cel-shaded SVG illustrations (İstanbul, CERN CMS, NUS Singapore, Esports Arena, Atlas Aerospace), radar icons, and Web Audio API sound effects in this repository are **100% original clean-room creations**—no copyrighted game textures, fonts, or `.wav` files are redistributed.

---

## Features

- **10 Interactive Menu Screens:** Loading Splash, Main Menu, Start Mission (*Mission Passed!* contact card), Briefing, Experience Log, Stats & Technical Skills, Projects Gallery (with native `<dialog>` lightbox), Engineering Arsenal, Interests & Philosophy, Network & Credits, and Options.
- **Full Keyboard & Mouse Control:** Navigate with `ArrowUp` / `ArrowDown`, cycle filters and sliders with `ArrowLeft` / `ArrowRight`, activate with `Enter`, and return to the Main Menu with `Esc` or `Backspace`.
- **Live `EN` / `TR` Bilingual Toggle:** Switch seamlessly between English and Turkish from the Main Menu or Options (persisted in `localStorage`).
- **Zero-Dependency Web Audio Synthesizer:** Custom retro menu sound effects (`highlight`, `select`, `back`, `adjust`, `start`, and `mission passed`) with a 16-bar volume equalizer and mute toggle.
- **Zero Build Step Required:** Pure semantic HTML5, modern CSS, and ES Modules—hostable directly from a GitHub branch.

---

## How to Host This on GitHub Pages Yourself

Because this project uses standard static files (`index.html`, `.nojekyll`, `assets/`), you don't need any bundler or CI pipeline to publish it on GitHub Pages.

### Option A: Personal Root Domain (`https://thinkfastdev.github.io/`)
1. Sign in to GitHub (`@thinkfastdev`) and click **New repository**.
2. Name the repository **`thinkfastdev.github.io`** (must match `<your-username>.github.io` exactly) and set visibility to **Public**.
3. Open a terminal in this folder (`e:\Coding\thinkfastgithubwebsite`) and run:
   ```powershell
   git init
   git add .
   git commit -m "Initial commit: GTA-SA inspired portfolio"
   git branch -M main
   git remote add origin https://github.com/thinkfastdev/thinkfastdev.github.io.git
   git push -u origin main
   ```
4. On GitHub, open your repository → **Settings** → **Pages**:
   - Under **Build and deployment → Source**, choose **Deploy from a branch**.
   - Select branch **`main`** and folder **`/ (root)`**, then click **Save**.
5. Wait ~60 seconds and visit **`https://thinkfastdev.github.io/`**!

### Option B: Project Subpath (`https://thinkfastdev.github.io/portfolio/`)
1. Create a public GitHub repository with any name you like (for example, `portfolio` or `thinkfast-site`).
2. Push this folder using the same `git` commands above (updating the remote URL to your new repo name).
3. Go to **Settings → Pages → Deploy from a branch (`main` / `root`)** and click **Save**.
4. Because all asset paths and `#/` routes in this project are relative, it works automatically under any subpath (`https://thinkfastdev.github.io/<repo-name>/`)!

---

## Local Preview

Because ES Modules (`<script type="module">`) require HTTP rather than `file://`, run any lightweight static server in this directory:

```powershell
# Using Python
python -m http.server 8123

# Or using Node.js
npx serve .
```

Then open `http://localhost:8123` in your browser.
