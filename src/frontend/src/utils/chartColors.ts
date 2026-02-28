// Medical-grade accessible chart color palette
export const COLORS = {
  withCondition: "oklch(0.42 0.16 252)", // Deep blue
  withoutCondition: "oklch(0.62 0.11 195)", // Teal
  amber: "oklch(0.68 0.18 32)",
  green: "oklch(0.56 0.13 162)",
  rose: "oklch(0.52 0.21 345)",
  navy: "oklch(0.26 0.09 252)",
  lightBlue: "oklch(0.72 0.1 220)",
  coral: "oklch(0.65 0.17 28)",
};

export const CHART_PALETTE = [
  COLORS.withCondition,
  COLORS.withoutCondition,
  COLORS.amber,
  COLORS.green,
  COLORS.rose,
  COLORS.lightBlue,
];

export const CONDITION_COLORS = {
  "With Heart Disease": COLORS.withCondition,
  "Without Heart Disease": COLORS.withoutCondition,
  "With Stroke": COLORS.rose,
  "Without Stroke": COLORS.withoutCondition,
  "With Diabetes": COLORS.amber,
  "Without Diabetes": COLORS.lightBlue,
  Active: COLORS.green,
  Inactive: COLORS.rose,
  Smokers: COLORS.coral,
  "Non-Smokers": COLORS.green,
  Drinkers: COLORS.amber,
  "Non-Drinkers": COLORS.lightBlue,
};
