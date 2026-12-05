import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { apiStatusSchema, type ApiStatus } from "./api-status.js";
import {
  cursorPaginationPageInfoSchema,
  type CursorPaginationPageInfo,
} from "./cursor-pagination-page-info.js";
import { userItemSchema, type UserItem } from "./user-item.js";

export type GetUsersResponseBody = {
  pageInfo: CursorPaginationPageInfo;
  /** @default 0 */
  totalPages?: number;
  /** @default 0 */
  totalCount?: number;
  status: ApiStatus;
  results: UserItem[];
  users: UserItem[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getUsersResponseBodySchema: Schema<GetUsersResponseBody> = s.object<GetUsersResponseBody>(
  {
    pageInfo: cursorPaginationPageInfoSchema,
    totalPages: s.defaulted(s.int(), 0),
    totalCount: s.defaulted(s.int(), 0),
    status: apiStatusSchema,
    results: s.array(s.lazy(() => userItemSchema)),
    users: s.array(s.lazy(() => userItemSchema)),
    _keysMap: {
      pageInfo: "page_info",
      totalPages: "total_pages",
      totalCount: "total_count",
    },
  },
  { additionalProperties: s.json() },
);
