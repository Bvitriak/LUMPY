"use client";

import type { LandingContent } from "./content";
import {
  controlPackages,
  floorAreas,
  floorAreaLabels,
  formatEstimate,
  properties,
} from "./estimate";
import { useLandingInteraction } from "./overlays";
import styles from "./landing.module.css";

type CalculatorChoicesProperties<Choice extends number> = {
  name: string;
  legend: string;
  options: readonly Choice[];
  labels: readonly string[];
  selected: Choice;
  onSelect: (choice: Choice) => void;
};

function CalculatorChoices<Choice extends number>({
  name,
  legend,
  options,
  labels,
  selected,
  onSelect,
}: CalculatorChoicesProperties<Choice>) {
  return (
    <fieldset className={styles.choiceGroup}>
      <legend>{legend}</legend>
      <div className={styles.choices} data-choice-group={name}>
        {options.map((choice) => (
          <label className={styles.choice} key={choice}>
            <input
              type="radio"
              name={name}
              checked={choice === selected}
              onChange={() => {
                onSelect(choice);
              }}
            />
            <span>{labels[choice]}</span>
          </label>
        ))}
      </div>
    </fieldset>
  );
}

export function Calculator({ content }: { content: LandingContent }) {
  const { calculator, language } = content;
  const { selection, setSelection, openOverlay } = useLandingInteraction();
  const { price, timeline } = formatEstimate(selection, language);

  return (
    <div className={styles.calculator}>
      <div className={styles.calculatorInputs}>
        <CalculatorChoices
          name="property"
          legend={calculator.propertyLabel}
          options={properties}
          labels={calculator.properties}
          selected={selection.property}
          onSelect={(property) => {
            setSelection((current) => ({ ...current, property }));
          }}
        />
        <CalculatorChoices
          name="floor-area"
          legend={calculator.areaLabel}
          options={floorAreas}
          labels={floorAreaLabels}
          selected={selection.floorArea}
          onSelect={(floorArea) => {
            setSelection((current) => ({ ...current, floorArea }));
          }}
        />
        <CalculatorChoices
          name="controls"
          legend={calculator.controlsLabel}
          options={controlPackages}
          labels={calculator.controls}
          selected={selection.controls}
          onSelect={(controls) => {
            setSelection((current) => ({ ...current, controls }));
          }}
        />
      </div>
      <div className={styles.estimate}>
        <div
          className={styles.estimateResult}
          aria-live="polite"
          aria-atomic="true"
        >
          <p className={styles.eyebrow}>{calculator.priceLabel}</p>
          <p className={styles.price}>{price}</p>
          <div className={styles.rule} />
          <p className={styles.technical}>{calculator.timelineLabel}</p>
          <p>{timeline}</p>
        </div>
        <p className={styles.muted}>{calculator.scope}</p>
        <button
          className={styles.primaryButton}
          type="button"
          aria-haspopup="dialog"
          onClick={(event) => {
            openOverlay({ type: "enquiry" }, event.currentTarget);
          }}
        >
          {calculator.action}
        </button>
        <p className={styles.technical}>{calculator.note}</p>
      </div>
    </div>
  );
}
