"use client";

import { useState, type KeyboardEvent } from "react";
import { ResponsivePhoto, type PhotoName } from "@/components/responsive-photo";
import type { LandingContent } from "./content";
import styles from "./landing.module.css";

const scenePhotos = [
  "scene-focus",
  "scene-evening",
  "scene-accent",
] as const satisfies readonly PhotoName[];

export function LightScenes({ scenes }: { scenes: LandingContent["scenes"] }) {
  const [selectedScene, selectScene] = useState(0);
  const scene = scenes.states[selectedScene];

  function handleTabKey(
    event: KeyboardEvent<HTMLButtonElement>,
    currentIndex: number,
  ) {
    const finalIndex = scenes.states.length - 1;
    const destination = {
      ArrowLeft: currentIndex === 0 ? finalIndex : currentIndex - 1,
      ArrowRight: currentIndex === finalIndex ? 0 : currentIndex + 1,
      Home: 0,
      End: finalIndex,
    };
    if (!Object.hasOwn(destination, event.key)) return;

    event.preventDefault();
    const nextIndex = destination[event.key as keyof typeof destination];
    event.currentTarget.parentElement
      ?.querySelectorAll<HTMLButtonElement>("button")
      [nextIndex]?.focus();
    selectScene(nextIndex);
  }

  return (
    <div className={styles.scene}>
      <div
        className={styles.sceneTabs}
        role="tablist"
        aria-label={scenes.title}
      >
        {scenes.states.map((state, index) => (
          <button
            key={state.label}
            id={`scene-tab-${String(index)}`}
            className={styles.sceneTab}
            type="button"
            role="tab"
            aria-controls="scene-panel"
            aria-selected={selectedScene === index}
            tabIndex={selectedScene === index ? 0 : -1}
            onClick={() => {
              selectScene(index);
            }}
            onKeyDown={(event) => {
              handleTabKey(event, index);
            }}
          >
            <span className={styles.wideSceneLabel}>
              {scenes.labels[index]}
            </span>
            <span className={styles.shortSceneLabel}>{state.label}</span>
          </button>
        ))}
      </div>
      <div
        className={styles.scenePanel}
        id="scene-panel"
        role="tabpanel"
        aria-labelledby={`scene-tab-${String(selectedScene)}`}
        tabIndex={0}
      >
        <div className={styles.sceneImage}>
          <ResponsivePhoto
            key={selectedScene}
            name={scenePhotos[selectedScene]}
            description={scenes.descriptions[selectedScene]}
            sizes="auto, (max-width: 720px) 100vw, (max-width: 1200px) 67vw, 935px"
            className={styles.scenePhoto}
          />
        </div>
        <div className={styles.sceneInformation}>
          <p className={styles.technical}>{scene.temperatureLabel}</p>
          <p className={styles.temperature}>{scene.temperature}</p>
          <p className={styles.measurement}>{scene.illuminance}</p>
          <div className={styles.rule} />
          <p className={styles.technical}>{scene.zonesLabel}</p>
          <p>{scene.zones}</p>
          <p className={styles.muted}>{scene.description}</p>
        </div>
      </div>
    </div>
  );
}
