import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  cursorPaginationPageInfoSchema,
  type CursorPaginationPageInfo,
} from "./cursor-pagination-page-info.js";
import { userVoteV2Schema, type UserVoteV2 } from "./user-vote-v2.js";

/** All Of CursorPaginationMeta, Votes. */
export type Votes = {
  pageInfo: CursorPaginationPageInfo;
  /** @default 0 */
  totalPages?: number;
  /** @default 0 */
  totalCount?: number;
  viewerVote: UserVoteV2 | null;
  results: UserVoteV2[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const votesSchema: Schema<Votes> = s.object<Votes>(
  {
    pageInfo: cursorPaginationPageInfoSchema,
    totalPages: s.defaulted(s.int(), 0),
    totalCount: s.defaulted(s.int(), 0),
    viewerVote: s.nullable(s.lazy(() => userVoteV2Schema)),
    results: s.array(s.lazy(() => userVoteV2Schema)),
    _keysMap: {
      pageInfo: "page_info",
      totalPages: "total_pages",
      totalCount: "total_count",
    },
  },
  { additionalProperties: s.json() },
);
