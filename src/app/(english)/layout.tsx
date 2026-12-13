import type { ReactNode } from "react";
import { LandingDocument } from "@/components/landing-document";
import { landingMetadata } from "@/features/landing/metadata";

export const metadata = landingMetadata("en");

export default function EnglishLayout({ children }: { children: ReactNode }) {
  return <LandingDocument language="en">{children}</LandingDocument>;
}
