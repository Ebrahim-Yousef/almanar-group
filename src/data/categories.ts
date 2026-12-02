import type { PropertyCategoryId } from "./properties";

export type CategoryFilterId = "all" | PropertyCategoryId;

export type CategoryLabelKey =
  | "all"
  | "ownership"
  | "unfurnishedRent"
  | "furnishedRent";

export interface PropertyCategoryFilter {
  readonly id: CategoryFilterId;
  readonly labelKey: CategoryLabelKey;
}

export const PROPERTY_CATEGORY_FILTERS: readonly PropertyCategoryFilter[] = [
  { id: "all", labelKey: "all" },
  { id: "ownership", labelKey: "ownership" },
  { id: "unfurnished-rent", labelKey: "unfurnishedRent" },
  { id: "furnished-rent", labelKey: "furnishedRent" },
] as const;
