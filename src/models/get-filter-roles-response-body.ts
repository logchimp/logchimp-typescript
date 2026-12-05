import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  cursorPaginationPageInfoSchema,
  type CursorPaginationPageInfo,
} from "./cursor-pagination-page-info.js";
import { roleItemSchema, type RoleItem } from "./role-item.js";

export type GetFilterRolesResponseBody = {
  pageInfo: CursorPaginationPageInfo;
  /** @default 0 */
  totalPages?: number;
  /** @default 0 */
  totalCount?: number;
  results: RoleItem[];
  roles: RoleItem[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getFilterRolesResponseBodySchema: Schema<GetFilterRolesResponseBody> =
  s.object<GetFilterRolesResponseBody>(
    {
      pageInfo: cursorPaginationPageInfoSchema,
      totalPages: s.defaulted(s.int(), 0),
      totalCount: s.defaulted(s.int(), 0),
      results: s.array(s.lazy(() => roleItemSchema)),
      roles: s.array(s.lazy(() => roleItemSchema)),
      _keysMap: {
        pageInfo: "page_info",
        totalPages: "total_pages",
        totalCount: "total_count",
      },
    },
    { additionalProperties: s.json() },
  );
