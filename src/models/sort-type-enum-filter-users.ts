import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Users are sorted by date creation. */
export const SortTypeEnumFilterUsers = {
  Asc: "ASC",
  Desc: "DESC",
} as const;
export type SortTypeEnumFilterUsers =
  | (typeof SortTypeEnumFilterUsers)[keyof typeof SortTypeEnumFilterUsers]
  | (string & {});

export const sortTypeEnumFilterUsersSchema: EnumSchema<SortTypeEnumFilterUsers> =
  s.enumOf<SortTypeEnumFilterUsers>(SortTypeEnumFilterUsers);
