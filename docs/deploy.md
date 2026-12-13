# GitHub Pages deployment

The [GitHub Pages workflow](../.github/workflows/pages.yml) publishes the
static export after a change lands on `main`. Its build reads the site origin
and project path from GitHub Pages and runs the full verification suite against
that path. The deployment job uploads the same verified artifact.

To verify a Pages build locally:

```sh
GITHUB_PAGES=true NEXT_PUBLIC_BASE_PATH=/LUMPY SITE_URL=https://bvitriak.github.io pnpm check
NEXT_PUBLIC_BASE_PATH=/LUMPY pnpm start
```

The build produces both languages, canonical links and the sitemap at
`/LUMPY/sitemap.xml`. GitHub Pages controls HTTPS and HTTP response headers.
The Pages export applies its CSP through HTML and keeps Subresource Integrity
on the initial script files. The `frame-ancestors` directive requires an HTTP
header and is only available on a host that supports custom response headers.

Verify the published language routes, font and image requests, calculator,
demo enquiry and missing-page response. To roll back a release, revert its
merge through a pull request so Pages publishes the restored revision.

[GitHub Pages custom workflows](https://docs.github.com/en/pages/getting-started-with-github-pages/using-custom-workflows-with-github-pages)

## Alternate static hosts

Build with the final HTTPS origin and optionally supply the URL path where
the project is mounted.

```sh
SITE_URL=https://example.com pnpm build
```

Publish `out/` with trailing slashes and serve `404.html` with status 404.
The generated `out/_headers` uses the Netlify-style headers format for a
root deployment. When mounting the export under a path, prefix the header
rules with that mount path in the hosting configuration.
When the host uses a different syntax, apply the shared headers from
`scripts/export-files.ts` and the matching policies from
`.next/lumpy-content-security-policy.json`. Serve the 404 policy with
the fallback document. Preserve script bodies and integrity attributes.
Keep HTML, security policies and assets from the same build together.
