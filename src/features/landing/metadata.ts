import type { Metadata } from "next";
import { sitePath } from "@/lib/site-path";
import { content } from "./content";

export function landingMetadata(): Metadata {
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

  const homepage = sitePath("/");

  return {
    ...content.metadata,
    icons: { icon: sitePath("/images/brand-monogram.svg") },
    ...(origin && {
      metadataBase: origin,
      alternates: {
        canonical: homepage,
      },
      openGraph: {
        ...content.metadata,
        siteName: "LUMPY",
        type: "website",
        url: homepage,
        locale: "en_US",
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
