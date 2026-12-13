import { siteBasePath, sitePath } from "../src/lib/site-path.ts";
import { readFile } from "node:fs/promises";
import { createServer } from "node:http";
import { extname } from "node:path";
import { gzipSync } from "node:zlib";
import {
  exportDirectory,
  exportPath,
  listFiles,
  sharedSecurityHeaders,
} from "./export-files.ts";

const contentTypes: Readonly<Record<string, string>> = {
  ".avif": "image/avif",
  ".css": "text/css; charset=utf-8",
  ".html": "text/html; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".png": "image/png",
  ".svg": "image/svg+xml",
  ".txt": "text/plain; charset=utf-8",
  ".webp": "image/webp",
  ".woff2": "font/woff2",
  ".xml": "application/xml; charset=utf-8",
};

const policies = JSON.parse(
  await readFile(".next/lumpy-content-security-policy.json", "utf8"),
) as Record<string, string>;
const files = new Map<
  string,
  { bytes: Buffer; compressed?: Buffer; type: string }
>();

for (const file of await listFiles(exportDirectory)) {
  const extension = extname(file);
  const type = contentTypes[extension];
  if (!type) continue;
  const pathname = exportPath(file);
  const bytes = await readFile(file);
  const compressed =
    type.startsWith("text/") && bytes.length > 1024
      ? gzipSync(bytes)
      : undefined;
  files.set(pathname, { bytes, compressed, type });
}

const fallback = files.get("/404.html");
if (!fallback) throw new Error("The static export is missing; run pnpm build");

const port = Number(process.env.PORT ?? 3000);
if (!Number.isInteger(port) || port < 0 || port > 65535)
  throw new Error("Invalid preview port");

const server = createServer((request, response) => {
  for (const [name, value] of Object.entries(sharedSecurityHeaders))
    response.setHeader(name, value);
  if (request.method !== "GET" && request.method !== "HEAD") {
    response.writeHead(405, { Allow: "GET, HEAD" }).end();
    return;
  }

  let pathname: string;
  try {
    pathname = decodeURI(
      new URL(request.url ?? "/", "http://localhost").pathname,
    );
  } catch {
    response.writeHead(400).end();
    return;
  }

  if (siteBasePath && pathname === siteBasePath) {
    response.writeHead(308, { Location: sitePath("/") }).end();
    return;
  }
  pathname = pathname.startsWith(`${siteBasePath}/`)
    ? pathname.slice(siteBasePath.length)
    : "";
  if (pathname === "/ru") {
    response.writeHead(308, { Location: sitePath("/ru/") }).end();
    return;
  }
  const filePath = pathname.endsWith("/") ? `${pathname}index.html` : pathname;
  const file = files.get(filePath);
  const selectedFile = file ?? fallback;
  const policy = file ? policies[filePath] : policies["/404.html"];
  const acceptsCompression = request.headers["accept-encoding"]
    ?.split(",")
    .some((value) =>
      /^\s*gzip\s*(?:;\s*q=(?!0(?:\.0+)?\s*$)[\d.]+\s*)?$/i.test(value),
    );
  const compressed = acceptsCompression ? selectedFile.compressed : undefined;
  const body = compressed ?? selectedFile.bytes;

  if (policy) response.setHeader("Content-Security-Policy", policy);
  if (selectedFile.compressed) response.setHeader("Vary", "Accept-Encoding");
  if (compressed) response.setHeader("Content-Encoding", "gzip");
  response.writeHead(file ? 200 : 404, {
    "Content-Type": selectedFile.type,
    "Content-Length": body.length,
    "Cache-Control":
      filePath.startsWith("/_next/static/") && file
        ? "public, max-age=31536000, immutable"
        : "no-cache",
  });
  response.end(request.method === "HEAD" ? undefined : body);
});

server.listen(port, "127.0.0.1", () => {
  const address = server.address();
  if (!address || typeof address === "string") {
    throw new Error("The preview did not open a TCP port");
  }
  process.send?.(address.port);
  console.log(
    `LUMPY preview is available at http://127.0.0.1:${String(address.port)}${sitePath("/")}`,
  );
});

if (process.connected) process.once("disconnect", () => server.close());
