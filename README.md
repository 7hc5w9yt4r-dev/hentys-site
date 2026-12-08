# craighenty.com

Personal website for Craig Henty, built with [Astro](https://astro.build) and hosted on Cloudflare Pages.

## Editing the content

All the words live in `src/data/site.ts`. To change something:

1. Open `src/data/site.ts` on GitHub and tap the pencil (edit) icon.
2. Change the text between the quote marks.
3. Commit the change. Cloudflare rebuilds the live site in about a minute.

To add a project, copy one of the `{ ... }` blocks in the `projects` list and change it.

## Hosting (Cloudflare Pages)

In Cloudflare: **Workers & Pages → Create → Pages → Connect to Git**, pick this repo, then:

| Setting | Value |
|---|---|
| Framework preset | Astro |
| Build command | `npm run build` |
| Build output directory | `dist` |

After the first deploy, go to **Custom domains** and add `craighenty.com` (and `www.craighenty.com`).

## Running it on a Mac (optional)

```sh
npm install
npm run dev
```

Then open http://localhost:4321.
