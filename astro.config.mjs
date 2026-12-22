// @ts-check
import { defineConfig } from 'astro/config';

import tailwindcss from "@tailwindcss/vite";

import sitemap from "@astrojs/sitemap";

import { copyFile, readdir, readFile, rm } from 'node:fs/promises';

const site = 'https://alidez.com';

/**
 * Cloudflare Pages serves the nearest 404.html for a missing URL, but Astro
 * builds src/pages/es/404.astro as es/404/index.html. Copy it to es/404.html
 * so missing /es/... URLs get the Spanish page instead of the English one.
 * @type {import('astro').AstroIntegration}
 */
const spanishNotFoundPage = {
  name: 'spanish-404-page',
  hooks: {
    'astro:build:done': async ({ dir }) => {
      await copyFile(new URL('es/404/index.html', dir), new URL('es/404.html', dir));
    },
  },
};

/**
 * Pages marked noindex, like a language's blog before it has any posts, stay out
 * of the sitemap. This runs just before the sitemap integration (integrations
 * run in order) and collects their URLs for its filter.
 */
const noindexUrls = new Set();
/** @type {import('astro').AstroIntegration} */
const findNoindexPages = {
  name: 'find-noindex-pages',
  hooks: {
    'astro:build:done': async ({ dir, pages }) => {
      for (const { pathname } of pages) {
        const path = pathname.replace(/^\//, '');
        const html = await readFile(new URL(`${path}index.html`, dir), 'utf8').catch(() => '');
        if (/<meta name="robots" content="noindex"/.test(html)) noindexUrls.add(new URL(path, site).href);
      }
    },
  },
};

/**
 * Astro copies every imported image into the build, shown or not. This takes out
 * the partner logos no page shows: on alidez.com, the ones still waiting for an OK
 * (logoApproved in src/data/partners.ts).
 * @type {import('astro').AstroIntegration}
 */
const dropHiddenLogos = {
  name: 'drop-hidden-partner-logos',
  hooks: {
    'astro:build:done': async ({ dir, pages }) => {
      const html = await Promise.all(pages.map(({ pathname }) =>
        readFile(new URL(`${pathname.replace(/^\//, '')}index.html`, dir), 'utf8').catch(() => '')));
      const logos = new Set((await readdir('src/assets/partners')).map((file) => file.split('.')[0]));
      for (const file of await readdir(new URL('_astro/', dir))) {
        if (logos.has(file.split('.')[0]) && !html.some((page) => page.includes(file))) await rm(new URL(`_astro/${file}`, dir));
      }
    },
  },
};

// https://astro.build/config
export default defineConfig({
  site,

  // Every page lives at an address ending in a slash (/about/). Links need the
  // slash too, or Cloudflare answers them with a redirect first. This makes
  // Astro's own links (like the blog's next page) end in one, and in dev a link
  // without it opens an error page, so a missing slash shows up.
  trailingSlash: 'always',

  i18n: {
    defaultLocale: "en",
    locales: ["en", "es"],
    routing: { prefixDefaultLocale: false },
  },

  vite: {
    plugins: [tailwindcss()]
  },

  integrations: [findNoindexPages, sitemap({
    i18n: {
      defaultLocale: 'en',
      locales: { en: 'en', es: 'es' }
    },
    filter: (page) => !noindexUrls.has(page),
  }), spanishNotFoundPage, dropHiddenLogos],
});
