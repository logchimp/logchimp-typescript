import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { boardPrivateSchema, type BoardPrivate } from "./board-private.js";
import {
  cursorPaginationPageInfoSchema,
  type CursorPaginationPageInfo,
} from "./cursor-pagination-page-info.js";

export type FilterBoardResponseBody = {
  pageInfo: CursorPaginationPageInfo;
  /** @default 0 */
  totalPages?: number;
  /** @default 0 */
  totalCount?: number;
  results: BoardPrivate[];
  boards: BoardPrivate[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const filterBoardResponseBodySchema: Schema<FilterBoardResponseBody> =
  s.object<FilterBoardResponseBody>(
    {
      pageInfo: cursorPaginationPageInfoSchema,
      totalPages: s.defaulted(s.int(), 0),
      totalCount: s.defaulted(s.int(), 0),
      results: s.array(s.lazy(() => boardPrivateSchema)),
      boards: s.array(s.lazy(() => boardPrivateSchema)),
      _keysMap: {
        pageInfo: "page_info",
        totalPages: "total_pages",
        totalCount: "total_count",
      },
    },
    { additionalProperties: s.json() },
  );
