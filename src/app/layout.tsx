import type { ReactNode } from "react";
import { LandingDocument } from "@/components/landing-document";
import { landingMetadata } from "@/features/landing/metadata";

export const metadata = landingMetadata();

export default function RootLayout({ children }: { children: ReactNode }) {
  return <LandingDocument>{children}</LandingDocument>;
}
