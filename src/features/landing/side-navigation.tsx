"use client";

import { useEffect, useState } from "react";
import { navigationSections, type LandingContent } from "./content";
import { OverlayButton } from "./overlays";
import styles from "./landing.module.css";

type Section = (typeof navigationSections)[number];

export function SideNavigation({
  navigation,
}: {
  navigation: LandingContent["navigation"];
}) {
  const [activeSection, setActiveSection] = useState<Section | null>(null);

  useEffect(() => {
    const sections = navigationSections.map((identifier) => ({
      identifier,
      element: document.getElementById(identifier),
    }));
    let scheduledFrame: number | undefined;

    function updateActiveSection() {
      scheduledFrame = undefined;
      const readingPosition = Math.max(120, Math.min(220, innerHeight * 0.24));
      let current: Section | null = null;
      for (const { identifier, element } of sections) {
        if (element && element.getBoundingClientRect().top <= readingPosition) {
          current = identifier;
        }
      }
      setActiveSection(current);
    }

    function scheduleUpdate() {
      scheduledFrame ??= requestAnimationFrame(updateActiveSection);
    }

    scheduleUpdate();
    window.addEventListener("scroll", scheduleUpdate, { passive: true });
    window.addEventListener("resize", scheduleUpdate);

    return () => {
      window.removeEventListener("scroll", scheduleUpdate);
      window.removeEventListener("resize", scheduleUpdate);
      if (scheduledFrame !== undefined) cancelAnimationFrame(scheduledFrame);
    };
  }, []);

  return (
    <div className={styles.sideNavigation}>
      <nav className={styles.sectionRail} aria-label={navigation.label}>
        {navigationSections.map((section, index) => (
          <a
            key={section}
            className={styles.sectionMarker}
            href={`#${section}`}
            aria-current={section === activeSection ? "location" : undefined}
          >
            <span className={styles.sectionName}>
              {navigation.links[index]}
            </span>
            <span className={styles.sectionTick} aria-hidden="true" />
          </a>
        ))}
      </nav>
      <OverlayButton
        className={styles.sectionToggle}
        label={navigation.menu}
        overlay={{ type: "menu", section: activeSection }}
      >
        <span className={styles.sectionToggleTicks} aria-hidden="true">
          {navigationSections.map((section) => (
            <span key={section} data-current={section === activeSection} />
          ))}
        </span>
      </OverlayButton>
    </div>
  );
}
