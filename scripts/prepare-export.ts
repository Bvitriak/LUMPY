import { siteBasePath } from "../src/lib/site-path.ts";
import { createHash } from "node:crypto";
import { readFile, writeFile } from "node:fs/promises";
import { join } from "node:path";
import {
  exportDirectory,
  exportPath,
  listFiles,
  sharedSecurityHeaders,
} from "./export-files.ts";

const scriptPathPattern = /^\/_next\/static\/[\w./-]+\.js$/;
const integrityByPath = new Map<string, string>();

function contentIntegrity(contents: Buffer | string) {
  return `sha256-${createHash("sha256").update(contents).digest("base64")}`;
}

for (const file of await listFiles(join(exportDirectory, "_next", "static"))) {
  if (!file.endsWith(".js")) continue;
  integrityByPath.set(exportPath(file), contentIntegrity(await readFile(file)));
}

function requiredIntegrity(pathname: string) {
  const assetPath = pathname.startsWith(`${siteBasePath}/`)
    ? pathname.slice(siteBasePath.length)
    : "";
  const integrity =
    scriptPathPattern.test(assetPath) && integrityByPath.get(assetPath);
  if (!integrity) throw new Error(`Unrecognized Next.js script: ${pathname}`);
  return integrity;
}

const policies: Record<string, string> = {};
let canonicalHomepage: URL | undefined;
for (const file of await listFiles(exportDirectory)) {
  if (!file.endsWith(".html")) continue;
  const source = await readFile(file, "utf8");
  const relativePath = exportPath(file);
  if (relativePath === "/index.html") {
    const canonical = /<link rel="canonical" href="([^"]+)"/.exec(source)?.[1];
    if (canonical) canonicalHomepage = new URL(canonical);
  }
  const scriptHashes = new Set<string>();
  const document = source
    .replace(
      /<script\b([^>]*)>([\s\S]*?)<\/script>/g,
      (_, attributes: string, body: string) => {
        const externalSource = /\bsrc="([^"]+)"/.exec(attributes)?.[1];
        const integrity = externalSource
          ? requiredIntegrity(externalSource)
          : contentIntegrity(body);
        scriptHashes.add(`'${integrity}'`);
        return externalSource
          ? `<script${attributes} integrity="${integrity}"></script>`
          : `<script${attributes}>${body}</script>`;
      },
    )
    .replace(/<link\b[^>]+as="script"[^>]+\/>/g, (tag) => {
      const source = /\bhref="([^"]+)"/.exec(tag)?.[1];
      if (!source) throw new Error("Script preload is missing its source");
      return tag.replace(/\/>$/, ` integrity="${requiredIntegrity(source)}"/>`);
    });

  const typefaceStyles = /<style id="lumpy-typefaces">([\s\S]*?)<\/style>/.exec(
    document,
  )?.[1];
  if (!typefaceStyles)
    throw new Error(`The typeface stylesheet is missing in ${relativePath}`);

  const scriptSources = scriptHashes.size
    ? ["'strict-dynamic'", ...scriptHashes].join(" ")
    : "'none'";
  const policy = [
    "default-src 'none'",
    "base-uri 'none'",
    "object-src 'none'",
    "form-action 'none'",
    "frame-ancestors 'none'",
    "connect-src 'self'",
    "img-src 'self'",
    "font-src 'self'",
    `style-src 'self' '${contentIntegrity(typefaceStyles)}'`,
    `script-src ${scriptSources}`,
  ].join("; ");

  let publishedDocument = document;
  if (process.env.GITHUB_PAGES === "true") {
    const headStart = /<head><meta charset="utf-8"\s*\/?>/i;
    if (!headStart.test(document)) {
      throw new Error(
        `The character encoding must precede the CSP in ${relativePath}`,
      );
    }
    const metaPolicy = policy.replace("; frame-ancestors 'none'", "");
    publishedDocument = document.replace(
      headStart,
      (tag) =>
        `${tag}<meta http-equiv="Content-Security-Policy" content="${metaPolicy}">`,
    );
  }
  await writeFile(file, publishedDocument);
  policies[relativePath] = policy;
  if (relativePath.endsWith("/index.html")) {
    policies[relativePath.slice(0, -"index.html".length)] = policy;
  }
}

if (!policies["/"] || !policies["/ru/"] || !policies["/404.html"]) {
  throw new Error(
    "The English, Russian and missing-page exports must all have a CSP",
  );
}

const routeHeaders = Object.entries(policies).map(
  ([pathname, policy]) => `${pathname}\n  Content-Security-Policy: ${policy}`,
);
const sharedHeaders = Object.entries(sharedSecurityHeaders).map(
  ([name, value]) => `  ${name}: ${value}`,
);
await writeFile(
  join(exportDirectory, "_headers"),
  [
    ["/*", ...sharedHeaders].join("\n"),
    "/_next/static/*\n  Cache-Control: public, max-age=31536000, immutable",
    ...routeHeaders,
    "",
  ].join("\n\n"),
);
await writeFile(
  join(".next", "lumpy-content-security-policy.json"),
  JSON.stringify(policies, null, 2),
);

const sitemapLocation = canonicalHomepage
  ? new URL("sitemap.xml", canonicalHomepage).href
  : undefined;
await writeFile(
  join(exportDirectory, "robots.txt"),
  `User-agent: *\nAllow: /\n${sitemapLocation ? `Sitemap: ${sitemapLocation}\n` : ""}`,
);
if (canonicalHomepage) {
  const urls = ["", "ru/"].map(
    (pathname) =>
      `<url><loc>${new URL(pathname, canonicalHomepage).href}</loc></url>`,
  );
  await writeFile(
    join(exportDirectory, "sitemap.xml"),
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${urls.join("")}</urlset>\n`,
  );
}
