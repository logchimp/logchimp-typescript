import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const SortTypeEnum = {
  Asc: "ASC",
  Desc: "DESC",
} as const;
export type SortTypeEnum = (typeof SortTypeEnum)[keyof typeof SortTypeEnum] | (string & {});

export const sortTypeEnumSchema: EnumSchema<SortTypeEnum> = s.enumOf<SortTypeEnum>(SortTypeEnum);
