# LUMPY

LUMPY is a static bilingual landing page for an architectural lighting studio.
Use React and strict TypeScript via the Next.js App Router, pnpm and CSS Modules.
Read `docs/product.md`, `docs/design.md` and `docs/decisions.md` before editing the landing page.

- Keep English at `/` and Russian at `/ru/` with the correct document language.
- Keep translated interface copy in `src/features/landing/content.ts`.
- Use the supplied artwork and check 360, 1024 and 1440 pixel viewports and representative widths between them.
- Keep the form local to the browser. A real submission service, personal data processing and publication require separate approval.
- Verify with `pnpm check` and run `pnpm lighthouse` against the production export.
- Update the corresponding documentation and `docs/audit/README.md` when implementation or verification changes.
