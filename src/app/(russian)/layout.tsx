import type { ReactNode } from "react";
import { LandingDocument } from "@/components/landing-document";
import { landingMetadata } from "@/features/landing/metadata";

export const metadata = landingMetadata("ru");

export default function RussianLayout({ children }: { children: ReactNode }) {
  return <LandingDocument language="ru">{children}</LandingDocument>;
}
