import { expect, test } from "vitest";
import {
  calculateEstimate,
  controlPackages,
  floorAreas,
  formatEstimate,
  initialEstimateSelection,
  properties,
} from "../../src/features/landing/estimate.ts";

// Raw price bounds and workdays from the Figma calculator.
const referenceEstimates = [
  [700, 1050, 10, 15],
  [1200, 1750, 15, 22],
  [1850, 2650, 21, 30],
  [900, 1250, 10, 15],
  [1400, 1950, 15, 22],
  [2050, 2850, 21, 30],
  [1200, 1650, 13, 18],
  [1700, 2350, 18, 25],
  [2350, 3250, 24, 33],
  [1650, 2200, 15, 20],
  [2150, 2900, 20, 27],
  [2800, 3800, 26, 35],
  [1000, 1500, 14, 19],
  [1500, 2200, 19, 26],
  [2150, 3100, 25, 34],
  [1200, 1700, 14, 19],
  [1700, 2400, 19, 26],
  [2350, 3300, 25, 34],
  [1500, 2100, 17, 22],
  [2000, 2800, 22, 29],
  [2650, 3700, 28, 37],
  [1950, 2650, 19, 24],
  [2450, 3350, 24, 31],
  [3100, 4250, 30, 39],
  [850, 1250, 10, 15],
  [1350, 1950, 15, 22],
  [2000, 2850, 21, 30],
  [1050, 1450, 10, 15],
  [1550, 2150, 15, 22],
  [2200, 3050, 21, 30],
  [1350, 1850, 13, 18],
  [1850, 2550, 18, 25],
  [2500, 3450, 24, 33],
  [1800, 2400, 15, 20],
  [2300, 3100, 20, 27],
  [2950, 4000, 26, 35],
];

test("every calculator choice matches the Figma estimate and workdays", () => {
  const estimates = properties.flatMap((property) =>
    floorAreas.flatMap((floorArea) =>
      controlPackages.map((controls) => {
        const { minimum, maximum, earliest, latest } = calculateEstimate({
          property,
          floorArea,
          controls,
        });
        return [minimum, maximum, earliest, latest];
      }),
    ),
  );
  expect(estimates).toEqual(referenceEstimates);
});

test("the initial estimate uses USD and localized workdays", () => {
  expect(formatEstimate(initialEstimateSelection, "en")).toEqual({
    price: "$1,400–$1,950",
    timeline: "15–22 working days",
  });
  expect(formatEstimate(initialEstimateSelection, "ru").timeline).toBe(
    "15–22 рабочих дня",
  );
});
