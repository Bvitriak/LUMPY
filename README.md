# LUMPY

[![LUMPY architectural lighting studio cover](.github/assets/lumpy-thumbnail.webp)](https://bvitriak.github.io/LUMPY/)

A bilingual landing page for an architectural lighting studio.
The production build is a static export from Next.js App Router, React, strict
TypeScript and CSS Modules.

[Live site](https://bvitriak.github.io/LUMPY/)

## Run locally

Use Node.js from `.nvmrc` and pnpm from `package.json`.

```sh
pnpm install --frozen-lockfile
pnpm dev
```

Open [the English page](http://localhost:3000) or [the Russian page](http://localhost:3000/ru/).

## Verify and preview

```sh
pnpm exec playwright install chromium
pnpm check
pnpm lighthouse
pnpm start
```

`pnpm start` serves the production export with its security headers on loopback.
The reports from Lighthouse are written to `test-results/lighthouse/`.

[Figma design](https://www.figma.com/design/uf813qk3GbsOaogDpBeDUu/LUMPY?node-id=0-1)
