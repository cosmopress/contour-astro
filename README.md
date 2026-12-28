# Contour

Contour is a static Astro portfolio for independent designers and small studios. It pairs four case studies with a studio journal, a services list, a process overview and FAQs. The menus, articles and expandable answers work without client-side JavaScript.

You can manage the portfolio with [CosmoPress](https://cosmopress.org/) or edit its Markdown and settings directly.

## Get started

If GitHub shows **Use this template**, choose **Create a new repository** to start with your own copy. Otherwise, fork the repository. Open your copy in [CosmoPress](https://cosmopress.org/) to edit it, or clone it to work locally.

## Run locally

Use Node.js 24. From the Contour project directory, install the locked dependencies and start Astro.

```sh
npm ci
npm run dev
```

Open the local address Astro prints. Before publishing, replace the example site URL and email in [`src/site.config.ts`](src/site.config.ts), and make the intro, About, and Contact copy your own.

## Make it yours

| What you can change | In CosmoPress | In the project |
| --- | --- | --- |
| Site name, description, author, and URL | Appearance → Site identity | [`src/site.config.ts`](src/site.config.ts) |
| Language, email, location, availability, colours and display options | Appearance | [`src/site.config.ts`](src/site.config.ts) |
| Header and footer links | Header & footer | [`src/navigation.ts`](src/navigation.ts) |
| Homepage intro, studio information, and contact copy | Pages | [`src/pages/`](src/pages) |
| Project details, covers, and case study text | Posts → Projects | [`src/content/projects/`](src/content/projects) |
| Studio notes, categories, tags and covers | Posts → Journal | [Journal](src/content/journal/) |
| Services and FAQs | Lists | [Services](src/data/services.ts) and [FAQs](src/data/faqs.json) |
| Studio photo and process cards | Pages → About | [About](src/pages/about.astro) |
| Custom palettes, typography and spacing | Code | [`src/styles/global.css`](src/styles/global.css) |

`appearance.theme` accepts `light`, `dark`, and `auto`. The `auto` option follows the visitor’s device. `appearance.accent` accepts `vermilion`, `cobalt`, `pine` or `ink`.

- **Portfolio** — `projectsOnHome` limits the newest featured projects, with a minimum of one. The first with a cover gets the lead position. Toggle `showDescriptions` on cards and `showYear` on case studies.
- **Journal** — Set `notesOnHome` to zero to hide the homepage journal section. Switch off `showReadingTime` to display dates alone.
- **Studio** — Update the location and availability text on Home and Contact. The location also appears on About.

## Edit pages and lists

On About, replace the studio image, update its description and reorder the process cards. The Studio menu links to the Services and Process sections on About and the FAQs on Contact. Update the corresponding menu links if you rename those anchors.

In Lists, add or reorder a service or question. Keep at least one example per list so the editor can copy its fields. New pages can reuse [BaseLayout](src/layouts/BaseLayout.astro) and the same prose styles as the case studies.

## Write a journal note

Start with [What the first proof is for](src/content/journal/first-proof.md). Only the title and publication date are required. Choose Process, Materials or Field notes, add tags and optionally upload a picture with alt text. Keep the body in plain Markdown for visual editing. The studio photograph is generated and also appears on About.

Both collections exclude `draft: true` from routes, indexes and the sitemap. A future date alone does not hide a post. Use CosmoPress scheduling for timed publication. Each detail route uses a single article with Astro’s Content component so you can enable comments in CosmoPress. Comments are off by default.

See the [CosmoPress theme guide](https://docs.cosmopress.org/guides/theme-development-tips/) for the file conventions.

## Add a project

Create a project in CosmoPress or save a Markdown file in [`src/content/projects/`](src/content/projects). A file named `north-loop.md` appears at `/work/north-loop/`.

```markdown
---
title: My project
description: A short introduction to the work.
pubDate: 2026-12-11
discipline: Art direction
client: Studio project
featured: true
draft: false
coverImage: ./images/north-loop.webp
coverImageAlt: A trail map and orange marker on pale stone.
coverImageCaption: A detail from the visual identity.
---

## The brief

Describe the problem, your approach, and what you made.
```

Each project requires a title, description, and publication date in `YYYY-MM-DD` format. Drafts stay off the public site. Set `featured: false` to keep a published project in the archive only.

Add a cover image and its alt text together. Relative image paths use Astro’s image optimization. You can also use paths such as `/images/cover.webp` for files in `public/images/`. The cover caption is optional. Case studies support inline photos, quotes, lists, code blocks, and tables in Markdown.

The four sample projects are fictional concepts with generated artwork. Replace them with your own projects when you set up your portfolio.

## Deploy

```sh
npm run build
npm run preview
```

The production site builds to `dist/`. For Cloudflare Workers, the included [Wrangler configuration](wrangler.jsonc) serves that directory and names the Worker `contour-portfolio`. For Vercel, choose the Astro preset and use this folder as the project root.

## License

[MIT](LICENSE)
