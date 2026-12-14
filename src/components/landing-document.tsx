import { readFileSync } from "node:fs";
import { join } from "node:path";
import type { ReactNode } from "react";
import type { Language } from "@/features/landing/content";
import { sitePath } from "@/lib/site-path";
import "@/styles/tokens.css";
import "@/styles/global.css";

const typefaceStyles = readFileSync(
  join(process.cwd(), "src/styles/typefaces.css"),
  "utf8",
)
  .replace(/\r\n?/g, "\n")
  .replaceAll('url("./', `url("${sitePath("/fonts/")}`);

export function LandingDocument({
  children,
  language,
}: {
  children: ReactNode;
  language: Language;
}) {
  return (
    <html lang={language}>
      <body>
        <style id="lumpy-typefaces">{typefaceStyles}</style>
        <link
          rel="preload"
          href={sitePath("/fonts/manrope-latin-wght-normal.woff2")}
          as="font"
          type="font/woff2"
          crossOrigin="anonymous"
        />
        {language === "ru" && (
          <link
            rel="preload"
            href={sitePath("/fonts/manrope-cyrillic-wght-normal.woff2")}
            as="font"
            type="font/woff2"
            crossOrigin="anonymous"
          />
        )}
        {children}
      </body>
    </html>
  );
}
