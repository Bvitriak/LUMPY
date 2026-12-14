[![LUMPY architectural lighting studio cover](.github/assets/lumpy-thumbnail.webp)](https://bvitriak.github.io/LUMPY/)

A bilingual landing page for an architectural lighting studio.
The production build is a static export from Next.js App Router, React, strict
TypeScript and CSS Modules.

## Run locally

Use Node.js from `.nvmrc` and pnpm from `package.json`.

```sh
pnpm install --frozen-lockfile
pnpm dev
```

## Verify and preview

```sh
pnpm exec playwright install chromium
pnpm check
pnpm lighthouse
pnpm start
```

`pnpm start` serves the production export with its security headers on loopback.
The reports from Lighthouse are written to `test-results/lighthouse/`.
