import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { apiStatusSchema, type ApiStatus } from "./api-status.js";
import {
  cursorPaginationPageInfoSchema,
  type CursorPaginationPageInfo,
} from "./cursor-pagination-page-info.js";
import { postSchema, type Post } from "./post.js";

export type GetFilterPostResponseBody = {
  pageInfo: CursorPaginationPageInfo;
  /** @default 0 */
  totalPages?: number;
  /** @default 0 */
  totalCount?: number;
  status: ApiStatus;
  posts: Post[];
  results: Post[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getFilterPostResponseBodySchema: Schema<GetFilterPostResponseBody> =
  s.object<GetFilterPostResponseBody>(
    {
      pageInfo: cursorPaginationPageInfoSchema,
      totalPages: s.defaulted(s.int(), 0),
      totalCount: s.defaulted(s.int(), 0),
      status: apiStatusSchema,
      posts: s.array(s.lazy(() => postSchema)),
      results: s.array(s.lazy(() => postSchema)),
      _keysMap: {
        pageInfo: "page_info",
        totalPages: "total_pages",
        totalCount: "total_count",
      },
    },
    { additionalProperties: s.json() },
  );
