import type {
  TQuotationCalculatorType,
  TQuotationOption,
  TZiyarahPricingMode,
} from "@/types/quotation.type";

export const ZIYARAH_PRICING_MODE_OPTIONS: Array<{
  value: TZiyarahPricingMode;
  label: string;
}> = [
  { value: "without", label: "Without Ziyarah" },
  { value: "with", label: "With Ziyarah" },
  { value: "both", label: "Both Ziyarah and without Ziyarah" },
];

export function getDefaultZiyarahPricingMode(
  calculatorType: TQuotationCalculatorType = "umrah",
): TZiyarahPricingMode {
  return calculatorType === "holiday" ? "without" : "both";
}

/** Prefer explicit mode; fall back to legacy ziyarah checkbox. */
export function resolveZiyarahPricingMode(
  option: Pick<TQuotationOption, "ziyarahPricingMode" | "includedServices">,
): TZiyarahPricingMode {
  if (
    option.ziyarahPricingMode === "without" ||
    option.ziyarahPricingMode === "with" ||
    option.ziyarahPricingMode === "both"
  ) {
    return option.ziyarahPricingMode;
  }

  return option.includedServices?.ziyarah ? "both" : "without";
}

export function isZiyarahServiceIncluded(mode: TZiyarahPricingMode): boolean {
  return mode === "with" || mode === "both";
}

/** Separate ziyarah cost field applies only when quoting both paths. */
export function usesZiyarahCost(mode: TZiyarahPricingMode): boolean {
  return mode === "both";
}

export function showsDualZiyarahPricing(mode: TZiyarahPricingMode): boolean {
  return mode === "both";
}
