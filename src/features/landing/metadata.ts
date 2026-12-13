import type { Metadata } from "next";
import { sitePath } from "@/lib/site-path";
import { content, type Language } from "./content";

export function landingMetadata(language: Language): Metadata {
  const originValue = process.env.SITE_URL;
  const origin = originValue ? new URL(originValue) : undefined;
  if (
    origin &&
    (origin.protocol !== "https:" ||
      origin.href !== `${origin.origin}/` ||
      origin.username ||
      origin.password)
  ) {
    throw new Error(
      "SITE_URL must be an HTTPS origin without a path, credentials or query",
    );
  }

  const localePath = sitePath(language === "en" ? "/" : "/ru/");

  return {
    ...content[language].metadata,
    icons: { icon: sitePath("/images/brand-monogram.svg") },
    ...(origin && {
      metadataBase: origin,
      alternates: {
        canonical: localePath,
        languages: {
          en: sitePath("/"),
          ru: sitePath("/ru/"),
          "x-default": sitePath("/"),
        },
      },
      openGraph: {
        ...content[language].metadata,
        siteName: "LUMPY",
        type: "website",
        url: localePath,
        locale: language === "en" ? "en_US" : "ru_RU",
        images: [
          {
            url: sitePath("/images/hero-1536.webp"),
            width: 1536,
            height: 1024,
          },
        ],
      },
    }),
  };
}
