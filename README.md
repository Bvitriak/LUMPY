# LUMPY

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

- [Product scope](docs/product.md)
- [Figma mapping and visual checks](docs/design.md)
- [Architecture decisions](docs/decisions.md)
- [Static hosting](docs/deploy.md)
- [Audit](docs/audit/README.md)
