import type { ReactNode } from "react";
import type { Language } from "@/features/landing/content";
import { sitePath } from "@/lib/site-path";
import "@/styles/tokens.css";
import "@/styles/global.css";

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
        <link
          rel="stylesheet"
          href={sitePath("/fonts/typefaces.css")}
          precedence="default"
        />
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
