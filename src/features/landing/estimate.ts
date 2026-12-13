import type { Language } from "./content.ts";

export const properties = [0, 1, 2] as const;
export const floorAreas = [0, 1, 2, 3] as const;
export const controlPackages = [0, 1, 2] as const;
export const floorAreaLabels = ["45 m²", "80 m²", "120 m²", "180+ m²"] as const;

export type EstimateSelection = {
  property: (typeof properties)[number];
  floorArea: (typeof floorAreas)[number];
  controls: (typeof controlPackages)[number];
};

export const initialEstimateSelection: EstimateSelection = {
  property: 0,
  floorArea: 1,
  controls: 1,
};

const areaEstimates = [
  { minimum: 700, maximum: 1050, earliest: 10, latest: 15 },
  { minimum: 900, maximum: 1250, earliest: 10, latest: 15 },
  { minimum: 1200, maximum: 1650, earliest: 13, latest: 18 },
  { minimum: 1650, maximum: 2200, earliest: 15, latest: 20 },
] as const;

const propertyAdjustments = [
  { minimum: 0, maximum: 0, days: 0 },
  { minimum: 300, maximum: 450, days: 4 },
  { minimum: 150, maximum: 200, days: 0 },
] as const;

const controlAdjustments = [
  { minimum: 0, maximum: 0, earliest: 0, latest: 0 },
  { minimum: 500, maximum: 700, earliest: 5, latest: 7 },
  { minimum: 1150, maximum: 1600, earliest: 11, latest: 15 },
] as const;

const dollars = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
  maximumFractionDigits: 0,
});
const russianPluralRules = new Intl.PluralRules("ru");

export function calculateEstimate({
  property,
  floorArea,
  controls,
}: EstimateSelection) {
  const areaEstimate = areaEstimates[floorArea];
  const propertyAdjustment = propertyAdjustments[property];
  const controlAdjustment = controlAdjustments[controls];

  return {
    minimum:
      areaEstimate.minimum +
      propertyAdjustment.minimum +
      controlAdjustment.minimum,
    maximum:
      areaEstimate.maximum +
      propertyAdjustment.maximum +
      controlAdjustment.maximum,
    earliest:
      areaEstimate.earliest +
      propertyAdjustment.days +
      controlAdjustment.earliest,
    latest:
      areaEstimate.latest + propertyAdjustment.days + controlAdjustment.latest,
  };
}

export function formatEstimate(
  selection: EstimateSelection,
  language: Language,
) {
  const { minimum, maximum, earliest, latest } = calculateEstimate(selection);
  const russianPlural = russianPluralRules.select(latest);
  const russianDays = { one: "рабочий день", few: "рабочих дня" };
  const workingDays =
    language === "en"
      ? "working days"
      : russianPlural === "one" || russianPlural === "few"
        ? russianDays[russianPlural]
        : "рабочих дней";

  return {
    price: `${dollars.format(minimum)}–${dollars.format(maximum)}`,
    timeline: `${String(earliest)}–${String(latest)} ${workingDays}`,
  };
}
