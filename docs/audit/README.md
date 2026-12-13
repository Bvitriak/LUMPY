# LUMPY audit

- **Date** – December 13, 2026
- **Scope** – the complete landing page, repository configuration and production export on `ai/1-lumpy-landing`.
- **Status** – no open critical or important source findings.

## Findings and fixes

The independent review confirmed three important and four useful findings.
The final integration pass exposed a separate footer hit-testing regression.

| Area              | Finding                                                           | Resolution                                                                     |
| ----------------- | ----------------------------------------------------------------- | ------------------------------------------------------------------------------ |
| Frontend          | A short case dialog initially scrolled to its last button         | Open at the first content and restore focus to the actual trigger              |
| Frontend          | A short mobile viewport could clip the last menu link             | Account for the header offset in the menu's scrollable height                  |
| Verification      | Lighthouse could measure an unrelated server at a fixed port      | Wait for the managed preview's assigned local port and isolate each report set |
| Frontend          | Some secondary actions had small click targets                    | Give the footer links and dialog close controls 44 px targets                  |
| Build             | Filesystem separators leaked into URL keys                        | Normalize paths before building CSP, SRI and preview lookups                   |
| SEO               | The sitemap could miss the origin loaded by Next.js               | Read the exported canonical homepage so the sitemap, robots and metadata agree |
| Security tests    | The original test would miss enquiry values in a GET URL          | Check all request URLs for the submitted synthetic name and contact            |
| Final integration | The wordmark's hit area could intercept the footer contact button | Remove the decorative wordmark from pointer hit testing                        |

## Verification

- `pnpm check` passed strict type-aware ESLint, Prettier, TypeScript, two Vitest tests, the production build and seven Playwright tests. The estimate test compares every one of the 36 combinations with the Figma values.
- The six 360, 1024 and 1440 px source frames were compared with local Chromium renders. The responsive review covered 21 widths from 320 to 1920 px for both languages. Short-viewport modal behavior was verified at 360 × 320 px.
- `pnpm audit --json` returned zero known vulnerabilities for the final lockfile. Gitleaks found no secrets in the reviewed source and build. Independent comparison verified the SHA-256 values for the inline and external scripts across five exported HTML files.
- Playwright checked the delivered CSP and integrity attributes, HSTS, the 404 response, rejection of POST, and the absence of enquiry values in outgoing requests. The static export keeps HTML, script hashes and headers together.
- An origin-enabled build emitted matching canonical and language URLs, robots metadata and a sitemap with both language routes.

## Measurement

Lighthouse 13.8.0 and headless Chrome 157 audited the local production export.
The four score columns correspond to Performance, Accessibility, Best Practices and SEO.

| Language | Profile | Performance | Accessibility | Best Practices | SEO |
| -------- | ------- | ----------- | ------------- | -------------- | --- |
| English  | Mobile  | 100         | 100           | 100            | 100 |
| English  | Desktop | 100         | 100           | 100            | 100 |
| Russian  | Mobile  | 100         | 100           | 100            | 100 |
| Russian  | Desktop | 100         | 100           | 100            | 100 |

Raw Lighthouse reports are generated under `test-results/lighthouse/` by
`pnpm lighthouse`.

Largest Contentful Paint was 1.43 s on mobile and 0.32 s on desktop. CLS was
zero in all four profiles. First-load script transfer was 149,145 bytes.

A separate loopback check sent 600 requests to both language pages and their
static image and font assets at a target rate of 100 requests per second.
All requests succeeded and local p95 response time was 8.9 ms.

## Release verification

GitHub Pages publishes the site at the repository project path. Confirm HTTPS,
caching and the HTML CSP on both languages, the Russian route redirect and a
real 404 response after deployment. Local Lighthouse and preview throughput
describe laboratory conditions. Real-user metrics and public hosting capacity
require measurements after deployment. GitHub CI and branch protection are
outside the local verification scope.

[Hosting instructions](../deploy.md)
