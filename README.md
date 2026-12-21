[![LUMPY architectural lighting studio cover](.github/assets/lumpy-thumbnail.webp)](https://bvitriak.github.io/LUMPY/)

A landing page for an architectural lighting studio.
The production build is a static export from Next.js App Router, React, strict
TypeScript and CSS Modules.

## Run locally

Use Node.js from `.nvmrc` and pnpm from `package.json`.

```sh
pnpm install --frozen-lockfile
pnpm dev
```

## Build and verify

```sh
pnpm check
```

This runs linting, formatting, TypeScript verification and the static production
build. The generated website is written to `out/` and deployed to GitHub Pages.
