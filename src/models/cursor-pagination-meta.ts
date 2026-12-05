import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  cursorPaginationPageInfoSchema,
  type CursorPaginationPageInfo,
} from "./cursor-pagination-page-info.js";

export type CursorPaginationMeta = {
  pageInfo: CursorPaginationPageInfo;
  /** @default 0 */
  totalPages?: number;
  /** @default 0 */
  totalCount?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const cursorPaginationMetaSchema: Schema<CursorPaginationMeta> = s.object<CursorPaginationMeta>(
  {
    pageInfo: cursorPaginationPageInfoSchema,
    totalPages: s.defaulted(s.int(), 0),
    totalCount: s.defaulted(s.int(), 0),
    _keysMap: {
      pageInfo: "page_info",
      totalPages: "total_pages",
      totalCount: "total_count",
    },
  },
  { additionalProperties: s.json() },
);
