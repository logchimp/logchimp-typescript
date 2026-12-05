import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  cursorPaginationPageInfoSchema,
  type CursorPaginationPageInfo,
} from "./cursor-pagination-page-info.js";
import { roadmapPrivateSchema, type RoadmapPrivate } from "./roadmap-private.js";

export type GetFilterRoadmapsResponseBody = {
  pageInfo: CursorPaginationPageInfo;
  /** @default 0 */
  totalPages?: number;
  /** @default 0 */
  totalCount?: number;
  results: RoadmapPrivate[];
  roadmaps: RoadmapPrivate[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getFilterRoadmapsResponseBodySchema: Schema<GetFilterRoadmapsResponseBody> =
  s.object<GetFilterRoadmapsResponseBody>(
    {
      pageInfo: cursorPaginationPageInfoSchema,
      totalPages: s.defaulted(s.int(), 0),
      totalCount: s.defaulted(s.int(), 0),
      results: s.array(s.lazy(() => roadmapPrivateSchema)),
      roadmaps: s.array(s.lazy(() => roadmapPrivateSchema)),
      _keysMap: {
        pageInfo: "page_info",
        totalPages: "total_pages",
        totalCount: "total_count",
      },
    },
    { additionalProperties: s.json() },
  );
