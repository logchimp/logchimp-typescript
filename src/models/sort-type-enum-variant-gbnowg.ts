import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Borders are sorted by date creation. */
export const SortTypeEnumVariantGbnowg = {
  Asc: "ASC",
  Desc: "DESC",
} as const;
export type SortTypeEnumVariantGbnowg =
  | (typeof SortTypeEnumVariantGbnowg)[keyof typeof SortTypeEnumVariantGbnowg]
  | (string & {});

export const sortTypeEnumVariantGbnowgSchema: EnumSchema<SortTypeEnumVariantGbnowg> =
  s.enumOf<SortTypeEnumVariantGbnowg>(SortTypeEnumVariantGbnowg);
