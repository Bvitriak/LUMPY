import Link from "next/link";
import { LandingDocument } from "@/components/landing-document";
import styles from "@/features/landing/landing.module.css";

export const metadata = {
  title: "Page not found | LUMPY",
  robots: { index: false },
};

export default function MissingPage() {
  return (
    <LandingDocument language="en">
      <main className={`${styles.constrained} ${styles.section}`}>
        <p className={styles.eyebrow}>404</p>
        <h1 className={styles.heading}>Page not found</h1>
        <p>
          <Link className={styles.secondaryButton} href="/">
            Return to LUMPY
          </Link>
        </p>
      </main>
    </LandingDocument>
  );
}
