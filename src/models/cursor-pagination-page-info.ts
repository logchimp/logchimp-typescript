import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CursorPaginationPageInfo = {
  /** Number of items in current page @default 0 */
  count?: number;
  /** Current page number */
  currentPage: number;
  /** Whether there are more pages @default false */
  hasNextPage?: boolean;
  /** Cursor for the last item */
  endCursor: string | null;
  /** Cursor for the first item */
  startCursor: string | null;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const cursorPaginationPageInfoSchema: Schema<CursorPaginationPageInfo> =
  s.object<CursorPaginationPageInfo>(
    {
      count: s.defaulted(s.int(), 0),
      currentPage: s.int(),
      hasNextPage: s.defaulted(s.boolean(), false),
      endCursor: s.nullable(s.string()),
      startCursor: s.nullable(s.string()),
      _keysMap: {
        currentPage: "current_page",
        hasNextPage: "has_next_page",
        endCursor: "end_cursor",
        startCursor: "start_cursor",
      },
    },
    { additionalProperties: s.json() },
  );
