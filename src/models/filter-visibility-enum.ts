import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const FilterVisibilityEnum = {
  Public: "public",
  Private: "private",
} as const;
export type FilterVisibilityEnum =
  | (typeof FilterVisibilityEnum)[keyof typeof FilterVisibilityEnum]
  | (string & {});

export const filterVisibilityEnumSchema: EnumSchema<FilterVisibilityEnum> =
  s.enumOf<FilterVisibilityEnum>(FilterVisibilityEnum);
