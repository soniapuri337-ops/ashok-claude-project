# Ashok Sanghavi, CFP ChFC CLU

Marketing site for a tax aware financial planning practice in Elkhart, Indiana,
operating under Global Financial Group LLC.

## Stack

- React 19 with TypeScript
- TanStack Router and TanStack Start
- Tailwind CSS v4
- Vite
- Deployed on Vercel

## Running locally

```bash
npm install
npm run dev
```

The dev server prints a local URL. Production build:

```bash
npm run build
```

## Where the content lives

Every piece of copy on the site is in a single file, `src/data/site.ts`. There
are no CMS calls, no runtime fetches, and no external data sources. To change
wording anywhere on the site, edit that file.

- `site` — name, phone, email, address, credentials, disclosure
- `areas` — the eight planning areas, each with copy, bullets and an image
- `servicePhases` — how those eight are grouped on the services page
- `home`, `about`, `servicesPage`, `beliefsPage`, `watchPage`, `calcPage`,
  `careerPage`, `contactPage` — per page copy
- `heroVideo` — the homepage hero background video paths

## Design system

Tokens are defined at the top of `src/styles.css` in the `@theme` block.

One rule runs through the whole site: **teal is the system money moves through,
gold is what stays with the client.** Gold (`--color-gold`) is never used
decoratively. It marks the "what this keeps" line on each planning area and the
word "keep" in the homepage headline.

## Deployment

See `DEPLOY.md`.
