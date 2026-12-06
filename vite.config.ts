import { defineConfig, type HtmlTagDescriptor, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';
import { site } from './src/shared/config/site.ts';
import { isSet } from './src/shared/config/types.ts';

const esc = (s: string) =>
  s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

function siteMeta(): Plugin {
  const base = isSet(site.siteUrl) ? site.siteUrl.replace(/\/+$/, '') + '/' : '';
  const { title, description, ogImage } = site.meta;
  const meta = (attr: 'name' | 'property', key: string, content: string): HtmlTagDescriptor => ({
    tag: 'meta',
    attrs: { [attr]: key, content: esc(content) },
    injectTo: 'head',
  });
  const links = site.downloads.items
    .map((d) => `<a href="${esc(d.url)}">${esc(d.button.en)} / ${esc(d.button.tr)}</a>`)
    .join('<br>');
  const noscript =
    `<div class="noscript"><img src="${esc(site.images.logo)}" alt="thinkfast" width="372" height="127">` +
    `<p>${esc(description.en)}</p><p lang="tr">${esc(description.tr)}</p><p>${links}</p>` +
    `<p>This page needs JavaScript. <span lang="tr">Bu sayfa için JavaScript gereklidir.</span></p></div>`;

  return {
    name: 'site-meta',
    transformIndexHtml: {
      order: 'post',
      handler: () => {
        const tags: HtmlTagDescriptor[] = [
          { tag: 'title', children: esc(title), injectTo: 'head' },
          meta('name', 'description', description.en),
          meta('property', 'og:type', 'website'),
          meta('property', 'og:site_name', 'thinkfast'),
          meta('property', 'og:title', title),
          meta('property', 'og:description', description.en),
          meta('property', 'og:image', base + ogImage),
          meta('property', 'og:image:width', '1200'),
          meta('property', 'og:image:height', '630'),
          meta('property', 'og:locale', 'en_US'),
          meta('property', 'og:locale:alternate', 'tr_TR'),
          meta('name', 'twitter:card', 'summary_large_image'),
          meta('name', 'twitter:title', title),
          meta('name', 'twitter:description', description.en),
          meta('name', 'twitter:image', base + ogImage),
          { tag: 'noscript', children: noscript, injectTo: 'body-prepend' },
        ];
        if (base) {
          tags.push({ tag: 'link', attrs: { rel: 'canonical', href: esc(base) }, injectTo: 'head' });
          tags.push(meta('property', 'og:url', base));
        }
        return tags;
      },
    },
  };
}

function classicScript(): Plugin {
  return {
    name: 'classic-script',
    apply: 'build',
    transformIndexHtml: {
      order: 'post',
      handler: (html) => {
        const out = html
          .replace(/<script type="module" crossorigin src="\.\//g, '<script defer src="./')
          .replace(/<link rel="stylesheet" crossorigin href="\.\//g, '<link rel="stylesheet" href="./');
        if (!out.includes('<script defer src="./')) {
          throw new Error('classic-script: script tag format changed');
        }
        return out;
      },
    },
  };
}

function contentPolicy(): Plugin {
  const policy = [
    "default-src 'none'",
    "script-src 'self'",
    "style-src 'self'",
    "img-src 'self' data:",
    "font-src 'self' data:",
    "media-src 'self' blob:",
    "connect-src 'self'",
    "base-uri 'none'",
    "form-action 'none'",
  ].join('; ');
  return {
    name: 'content-policy',
    apply: 'build',
    transformIndexHtml: {
      order: 'post',
      handler: (html) => {
        const charset = '<meta charset="UTF-8" />';
        if (!html.includes(charset)) throw new Error('content-policy: missing <meta charset="UTF-8" />');
        return html.replace(charset, `${charset}<meta http-equiv="Content-Security-Policy" content="${esc(policy)}" />`);
      },
    },
  };
}

function screenPages(): Plugin {
  return {
    name: 'screen-pages',
    apply: 'build',
    enforce: 'post',
    generateBundle(_, bundle) {
      const page = bundle['index.html'];
      if (page?.type !== 'asset') throw new Error('screen-pages: missing index.html');
      for (const { id } of site.menu) this.emitFile({ type: 'asset', fileName: `${id}.html`, source: page.source });
      if (!isSet(site.siteUrl)) return;
      const root = esc(new URL(site.siteUrl).pathname);
      this.emitFile({
        type: 'asset',
        fileName: '404.html',
        source:
          `<!doctype html><html lang="en"><head><meta charset="UTF-8"><meta name="color-scheme" content="dark">` +
          `<meta name="robots" content="noindex"><meta http-equiv="refresh" content="0; url=${root}">` +
          `<title>thinkfast</title></head><body><a href="${root}">thinkfast</a></body></html>`,
      });
    },
  };
}

export default defineConfig({
  base: './',
  plugins: [react(), siteMeta(), classicScript(), contentPolicy(), screenPages()],
  resolve: { alias: { '@': '/src' } },
  build: {
    modulePreload: false,
    cssCodeSplit: false,
    rolldownOptions: { output: { format: 'iife', codeSplitting: false } },
  },
});
