# Alidez website

The source for [alidez.com](https://alidez.com), the website of Alidez, a Mexican company that turns nopal cactus into livestock feed, fish feed and snacks, and plants it to protect and restore land.

The site is built with [Astro](https://astro.build) and [Tailwind CSS](https://tailwindcss.com). It's bilingual: English is the default language at `/`, and Spanish lives under `/es/`.

## Getting started

You need Node.js 22.12 or newer (`mise.toml` pins Node 22) and [pnpm](https://pnpm.io).

```sh
pnpm install
pnpm dev
```

The dev server runs at http://localhost:4321.

| Command                              | What it does                                                      |
| :----------------------------------- | :---------------------------------------------------------------- |
| `pnpm dev`                           | Start the dev server at `localhost:4321`                          |
| `pnpm build`                         | Build the site into `dist/`, as alidez.com shows it               |
| `CF_PAGES_BRANCH=sandbox pnpm build` | Build it the way a [Cloudflare preview](#previews) shows it       |
| `pnpm preview`                       | Serve the built site locally to check it                          |
| `pnpm astro …`                       | Run other Astro CLI commands                                      |

## Project structure

```text
src/
├── pages/                    One file per page: English at the root, Spanish under es/
│   ├── index.astro             Home
│   ├── solutions/              Animal Feed, Fish Feed, Cactus Snacks and Land Restoration
│   ├── impact.astro
│   ├── about.astro
│   ├── contact.astro
│   ├── blog/                   The blog: its lists, topic pages and posts
│   ├── 404.astro
│   └── es/                     The same pages in Spanish
├── components/               Page sections and shared parts (Nav, Footer, ContactCta, Icon, …)
│   ├── home/                   Home's hero and introduction
│   ├── solution/               Animal Feed sections
│   ├── solution-page/          Sections the solution pages share
│   ├── fish/                   Fish Feed's quote request
│   ├── snacks/                 Cactus Snacks' order request
│   ├── impact/                 Impact page sections
│   ├── about/                  About page sections, plus PageHeader for the inner pages
│   ├── contact/                The contact page and its form
│   ├── form/                   The parts the forms are built from
│   ├── blog/                   Post cards, tags and the topic filter
│   └── nav/                    The Solutions menu, on desktop and on phones
├── content/
│   └── blog/                   Blog posts in Markdown, under en/ and es/
├── layouts/
│   ├── BaseLayout.astro        <head> tags (SEO, canonical, hreflang), nav and footer
│   ├── BlogIndexLayout.astro   The blog's lists
│   └── PostLayout.astro        A blog post
├── i18n/
│   ├── en.json                 All the site's text in English, by key
│   ├── es.json                 The same keys in Spanish
│   └── utils.ts                useTranslations() and prefix() helpers
├── data/
│   ├── solutions.ts            The four solution lines
│   ├── partners.ts             Partners on Home
│   ├── contact.ts              Topics on the contact page
│   └── blog.ts                 Which posts show, in what order, and their addresses
├── assets/
│   ├── brand/                  Logo files for the nav and footer
│   ├── photos/                 Real photos
│   ├── partners/               Partner logos
│   └── ai/                     AI placeholder images
├── styles/
│   └── global.css              Tailwind theme (colors, fonts) and shared utilities
├── config.ts                 Contact email, form addresses, newsletter and preview switches
└── content.config.ts         The details each blog post has
public/                       Files served as-is: icons, share image, robots.txt and _redirects
astro.config.mjs              Astro settings, the sitemap and three small build steps
```

## Editing content

### Text and translations

All text lives in `src/i18n/en.json` and `src/i18n/es.json`, under the same keys. A key starts with the page or section it belongs to, like `fish.header.heading`. Components read the text with `useTranslations(lang)`:

```astro
---
import { useTranslations } from '@/i18n/utils';
const t = useTranslations(lang);
---
<h2>{t('contact.heading')}</h2>
```

When you add or change a key, update both files. A key missing from one language falls back to English, then to the key itself.

### Pages

Every page exists twice: `src/pages/<page>.astro` in English and `src/pages/es/<page>.astro` in Spanish. Both are thin wrappers that set `lang` and list the same components, so a section you add to one goes in the other too. The two languages use the same English slugs, so the language switch only adds or removes `/es`.

Addresses end in a slash, and links need it too: `/about/`, not `/about`. The dev server shows an error page for a link without it. Start internal links with `prefix(lang)` from `src/i18n/utils.ts`, so they stay in the page's language.

Some sections are left out until their content is confirmed. Comments in the page files say which ones, and what they're waiting for.

### Solution lines

`src/data/solutions.ts` lists the four lines: Animal Feed, Fish Feed, Cactus Snacks and Land Restoration. The menu, Home, the footer, the 404 pages and the contact page's topics all read it. Set `ready: false` to take a line out of all of them. Its page stays online until you remove its files from `src/pages/`.

A line's name and one-line description are `lines.<id>.t` and `lines.<id>.d` in the text files.

### Partners

`src/data/partners.ts` lists the partners on Home. Each one has a tier (`pilot`, `national` or `global`), a full name (`label`) and a short name (`short`), which takes the logo's place when there isn't one.

To add a logo:

1. Put the file in `src/assets/partners/`, import it in `partners.ts` and set it as the partner's `logo`. It now shows on previews.
2. Once the partner agrees to it being shown, add `logoApproved: true`. Only then does it show on alidez.com.

While there's no logo to show at all, the tiles are just names.

### Blog posts

Posts are Markdown files in `src/content/blog/en/` and `src/content/blog/es/`. The file's name is the post's address: `en/why-we-work-with-nopal.md` becomes `/blog/why-we-work-with-nopal/`. A post shows only in its own language's blog. To translate one, add a file with the same name to the other folder, and the language switch connects the two. The footer links to a language's blog once it has a post to show.

Each post starts with its details:

```yaml
---
title: Nopal as a windbreak and a firebreak
description: One or two sentences, shown under the title and on the post's card.
date: 2026-12-11
topic: land-restoration   # or animal-feed, fish-feed, cactus-snacks, projects, company
image: ../../../assets/photos/Nopal_Field_6.jpg
imageAlt: Long rows of nopal cactus running toward wooded hills
related: land             # optional: links to animal, fish, snacks or land at the end
draft: true               # shows on previews only; remove it to publish
---
```

`src/content.config.ts` describes these fields and the other optional ones: `imageCaption`, `author` and `featured`, which gives a post the big card at the top of the blog. Links inside a post are written out in full, with the slash at the end: `/solutions/land-restoration/`, or `/es/solutions/land-restoration/` in Spanish.

### Founder and contact email

- **Founder:** the text is under `about.founder.*` in `en.json` and `es.json`. The photo and an optional LinkedIn button are set at the top of `src/components/about/FounderSection.astro`.
- **Contact email:** `CONTACT_EMAIL` in `src/config.ts`.

### Images

Put real photos in `src/assets/photos/` and import them in the component that shows them. Astro's `<Image>` resizes and converts them at build time. Add only the photos the site uses, not the whole folder they came in.

Clean up a phone photo before adding it. This command turns it the right way up, shrinks it to 2048px wide if it's larger, and removes its location data:

```sh
magick in.jpg -auto-orient -resize '2048x>' -strip out.jpg
```

The header photos on Fish Feed, Cactus Snacks and Land Restoration are cropped to fit the cactus pads, and have `_pad` in their names. The proportions are in `src/components/solution-page/SolutionHeader.astro`.

AI placeholder images are in `src/assets/ai/`. When a real photo replaces one, change the import and leave the AI file where it is. Images that nothing imports aren't published.

## Forms

Three forms send to Kumiro, where Alidez reads and answers its messages:

| Form          | Where                                | Its address in `src/config.ts` |
| :------------ | :----------------------------------- | :----------------------------- |
| Contact       | `/contact/`                          | `CONTACT_FORM_ENDPOINT`        |
| Quote request | Animal Feed and Fish Feed (`#quote`) | `QUOTE_FORM_ENDPOINT`          |
| Order request | Cactus Snacks (`#order`)             | `ORDER_FORM_ENDPOINT`          |

They all use `src/components/form/KumiroForm.astro`, which checks the fields, sends them from the visitor's browser and shows whether it worked.

- **Tests are real messages.** Forms on previews and on the dev server send to the same inbox as alidez.com.
- **A new site address has to be added in Kumiro.** Each form only accepts messages from the websites in its settings there (Inquiries > Forms > Settings), and from localhost.
- **Another line's quote form:** put the line's own questions inside `form/QuoteForm.astro`, the way `fish/QuoteRequestForm.astro` does. Each line sends its own subject, which tells them apart in the inbox.
- **Links to the contact page:** `contactHref(lang, 'fish')` from `src/data/contact.ts` opens it with that topic picked, at `/contact/?topic=fish`.

The newsletter sign-up on Home, the blog and the footer has no service behind it yet. Until `NEWSLETTER_ENDPOINT` in `src/config.ts` has an address, every sign-up ends in an error message, so keep `SHOW_NEWSLETTER` set to `false` on `main`.

## Styling

`src/styles/global.css` sets up Tailwind and the design system:

- **Colors:** `brand`, `brand-dark`, `forest`, `amber`, `cream`, `leaf`, `soil`, `ink`, `ink-soft`, `line` and `panel`, used as Tailwind classes like `bg-forest` or `text-ink-soft`. Use `brand-dark` for small green text, where `brand` is too light to read. Forms also have `field` for borders, and `error` and `error-on-dark` for errors.
- **Fonts:** Hanken Grotesk (`font-sans`) and Playfair Display (`font-serif`), loaded through Fontsource.
- **Utilities:** `wrapper` (page width and side padding), `section-y` (section spacing), `eyebrow`, `heading-display`, `heading-section`, `heading-item` and `lead`. `prose` styles the text of blog posts.
- **Keyboard focus:** add `on-dark` to a dark section, and `on-light` to a light card inside one, so the focus outline stays visible.

## Brand assets

The logo and icons were redrawn as vectors in the Claude Design project "Logo redraw project", using the colors from `global.css`.

- **Nav and footer:** the horizontal logo in `src/assets/brand/`. The plain version sits on the cream nav, and the `-on-dark` version on the dark footer.
- **Favicons:** `favicon.svg` for current browsers, which switches to leaf green in dark mode, and `favicon.ico` (16, 32 and 48 px) for Safari and older browsers.
- **App icons:** `apple-touch-icon.png` for iPhone and iPad. `icon-192.png`, `icon-512.png` and `icon-maskable-512.png` are for Android and are listed in `site.webmanifest`.
- **Share image:** `og-image-1200x630.png` shows in link previews on WhatsApp, LinkedIn, Slack and iMessage.

The design project's `brand/` folder has the other formats: PNG and stacked versions of the logo, an email signature logo and an 800px social media avatar. Below 64px, use the compact mark, which has no sun rays.

## SEO

- `site` in `astro.config.mjs` is `https://alidez.com`. `BaseLayout.astro` builds the canonical, `hreflang` and `og:image` links from it.
- `@astrojs/sitemap` generates `sitemap-index.xml` at build time, and `public/robots.txt` points to it.
- The 404 pages are marked `noindex`, and so is a language's blog while only the other language has posts. Those pages stay out of the sitemap.

## Deployment

The site is hosted on Cloudflare Pages, which builds it from GitHub:

- Pushes to `main` deploy to [alidez.com](https://alidez.com), which is also served at alidez.pages.dev.
- Pushes to other branches get a preview at `<branch>.alidez.pages.dev`. Merge into `main`, for example through a pull request, to publish.
- `www.alidez.com` redirects to `alidez.com` through a Cloudflare Redirect Rule.
- `public/_redirects` sends old addresses to the right page: `/en/…`, where English used to live, to the same page at the root, and the old `/solution/` page to Animal Feed.
- Cloudflare also runs alidez.com's DNS and the email forwarding for hola@alidez.com. Leave the MX and TXT records alone when changing DNS.

### Previews

A preview also shows what isn't on alidez.com yet: blog drafts, with a "Draft" tag, and partner logos that aren't approved. So does `pnpm dev`. `IS_PREVIEW` in `src/config.ts` decides this from `CF_PAGES_BRANCH`, the branch name Cloudflare gives each build: every branch except `main` is a preview.

Cloudflare tells search engines not to list previews, but anyone with the link can open one.

### Build steps

Three small integrations in `astro.config.mjs` run after each build:

- `find-noindex-pages` finds the pages marked `noindex`, so the sitemap can leave them out.
- `spanish-404-page` copies the Spanish 404 page from `es/404/index.html` to `es/404.html`. Cloudflare Pages serves the nearest `404.html` for a missing URL, so without the copy a missing `/es/` page would show the English one.
- `drop-hidden-partner-logos` deletes the partner logos no page shows. Astro publishes every image the code imports, even one that's hidden.
