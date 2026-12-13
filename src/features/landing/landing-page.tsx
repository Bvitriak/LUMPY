import type { ReactNode } from "react";
import Link from "next/link";
import { Brand } from "@/components/brand";
import { ResponsivePhoto } from "@/components/responsive-photo";
import { Calculator } from "./calculator";
import {
  casePhotos,
  content,
  navigationSections,
  type Language,
} from "./content";
import { LightScenes } from "./light-scenes";
import { LandingOverlays, OverlayButton } from "./overlays";
import styles from "./landing.module.css";

type Introduction = {
  label: string;
  title: string;
  description?: string;
};

function Section({
  identifier,
  introduction,
  children,
}: {
  identifier: string;
  introduction: Introduction;
  children: ReactNode;
}) {
  return (
    <section
      className={`${styles.constrained} ${styles.section}`}
      id={identifier}
      aria-labelledby={`${identifier}-heading`}
      tabIndex={-1}
    >
      <div className={styles.rule} />
      <div className={styles.sectionIntroduction}>
        <p className={styles.eyebrow}>{introduction.label}</p>
        <h2 className={styles.heading} id={`${identifier}-heading`}>
          {introduction.title}
        </h2>
        {introduction.description && (
          <p className={styles.muted}>{introduction.description}</p>
        )}
      </div>
      {children}
    </section>
  );
}

export function LandingPage({ language }: { language: Language }) {
  const page = content[language];
  const {
    navigation,
    hero,
    diagnosis,
    scenes,
    calculator,
    cases,
    process,
    footer,
  } = page;
  const alternateLanguage = language === "en" ? "ru" : "en";
  const alternatePath = language === "en" ? "/ru/" : "/";

  return (
    <LandingOverlays content={page}>
      <a className={styles.skipLink} href="#top">
        {navigation.skip}
      </a>
      <header className={styles.header}>
        <div className={`${styles.constrained} ${styles.headerContent}`}>
          <Brand />
          <nav className={styles.navigation} aria-label={navigation.label}>
            {navigationSections.map((section, index) => (
              <a
                key={section}
                className={styles.quietButton}
                href={`#${section}`}
              >
                {navigation.links[index]}
              </a>
            ))}
          </nav>
          <div className={styles.headerControls}>
            <p className={`${styles.technical} ${styles.headerEstimate}`}>
              {navigation.estimate}
            </p>
            <a className={styles.secondaryButton} href="#estimate">
              {navigation.estimateAction}
            </a>
            <OverlayButton
              className={`${styles.quietButton} ${styles.mobileMenu}`}
              overlay={{ type: "menu" }}
            >
              {navigation.menu}
            </OverlayButton>
          </div>
        </div>
      </header>

      <main id="top" tabIndex={-1}>
        <section
          className={`${styles.constrained} ${styles.hero}`}
          aria-labelledby="hero-heading"
        >
          <div className={styles.heroComposition}>
            <div className={styles.heroText}>
              <p className={styles.eyebrow}>{hero.label}</p>
              <h1 className={styles.display} id="hero-heading">
                {hero.title}
              </h1>
              <p className={`${styles.muted} ${styles.heroDescription}`}>
                {hero.description}
              </p>
              <div className={styles.heroActions}>
                <a className={styles.primaryButton} href="#estimate">
                  {hero.primaryAction}
                </a>
                <a className={styles.quietButton} href="#scenes">
                  {hero.secondaryAction}
                </a>
              </div>
            </div>
            <figure className={styles.heroFigure}>
              <ResponsivePhoto
                name="hero"
                description={hero.imageDescription}
                sizes="(max-width: 720px) 110vw, (max-width: 1200px) 62vw, 870px"
                className={styles.heroPhoto}
                priority
              />
              <figcaption
                className={`${styles.technical} ${styles.heroCaption}`}
              >
                <span>{hero.caption[0]}</span>
                <span>{hero.caption[1]}</span>
              </figcaption>
            </figure>
          </div>
          <div className={styles.rule} />
          <ul className={`${styles.technical} ${styles.specifications}`}>
            {hero.specifications.map((specification) => (
              <li key={specification}>{specification}</li>
            ))}
          </ul>
        </section>

        <Section identifier="diagnosis" introduction={diagnosis}>
          <div className={styles.diagnosisGrid}>
            {diagnosis.items.map(([title, description]) => (
              <article className={styles.diagnosisItem} key={title}>
                <h3 className={styles.subheading}>{title}</h3>
                <p className={styles.muted}>{description}</p>
              </article>
            ))}
          </div>
        </Section>

        <Section identifier="scenes" introduction={scenes}>
          <LightScenes scenes={scenes} />
          <p className={styles.technical}>{scenes.note}</p>
        </Section>

        <Section identifier="estimate" introduction={calculator}>
          <Calculator content={page} />
        </Section>

        <Section identifier="cases" introduction={cases}>
          <div className={styles.caseGrid}>
            {cases.entries.map((entry, index) => (
              <article className={styles.caseCard} key={entry.title}>
                <ResponsivePhoto
                  name={casePhotos[index]}
                  description={entry.imageDescription}
                  sizes="(max-width: 720px) 100vw, (max-width: 1200px) 34vw, 450px"
                  className={styles.casePhoto}
                />
                <p className={styles.technical}>{entry.specifications}</p>
                <h3 className={styles.subheading}>{entry.title}</h3>
                <p className={styles.muted}>{entry.description}</p>
                <OverlayButton
                  className={styles.quietButton}
                  label={`${cases.action} · ${entry.title}`}
                  overlay={{ type: "case", index }}
                >
                  {cases.action}
                </OverlayButton>
              </article>
            ))}
          </div>
        </Section>

        <Section identifier="process" introduction={process}>
          <ol className={styles.processList} role="list">
            {process.steps.map(([title, description], index) => (
              <li className={styles.processStep} key={title}>
                <span className={styles.stepNumber} aria-hidden="true">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <div>
                  <h3 className={styles.subheading}>{title}</h3>
                  <p className={styles.muted}>{description}</p>
                </div>
              </li>
            ))}
          </ol>
          <aside className={styles.warranty} aria-labelledby="warranty-heading">
            <h3 className={styles.eyebrow} id="warranty-heading">
              {process.warranty[0]}
            </h3>
            <p>{process.warranty[1]}</p>
          </aside>
        </Section>
      </main>

      <footer className={`${styles.constrained} ${styles.footer}`}>
        <div className={styles.rule} />
        <div className={styles.footerGrid}>
          <section className={styles.contact} aria-labelledby="contact-heading">
            <p className={styles.technical}>{footer.label}</p>
            <h2 className={styles.heading} id="contact-heading">
              {footer.title}
            </h2>
            <p className={styles.muted}>{footer.description}</p>
            <OverlayButton
              className={styles.primaryButton}
              overlay={{ type: "enquiry" }}
            >
              {footer.action}
            </OverlayButton>
          </section>
          <section
            className={styles.questions}
            aria-labelledby="questions-heading"
          >
            <h2 className={styles.eyebrow} id="questions-heading">
              {footer.questionsLabel}
            </h2>
            {footer.questions.map(([question, answer]) => (
              <details key={question}>
                <summary>
                  {question}
                  <span
                    className={styles.questionIndicator}
                    aria-hidden="true"
                  />
                </summary>
                <p className={styles.muted}>{answer}</p>
              </details>
            ))}
          </section>
        </div>
        <div className={styles.wordmark} aria-hidden="true">
          <span>LUMPY</span>
        </div>
        <div className={styles.rule} />
        <div className={`${styles.technical} ${styles.footerMetadata}`}>
          <p>{footer.caption[0]}</p>
          <div className={styles.footerLinks}>
            <a href="?intro=1">{navigation.intro}</a>
            <Link
              href={alternatePath}
              hrefLang={alternateLanguage}
              lang={alternateLanguage}
              aria-label={navigation.languageLabel}
              prefetch={false}
            >
              {navigation.language}
            </Link>
            <p>{footer.caption[1]}</p>
          </div>
        </div>
      </footer>
    </LandingOverlays>
  );
}
