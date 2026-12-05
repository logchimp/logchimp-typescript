import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { boardItemSchema, type BoardItem } from "./board-item.js";
import { postVoteSchema, type PostVote } from "./post-vote.js";
import { publicUserInfoSchema, type PublicUserInfo } from "./public-user-info.js";
import { roadmapItemSchema, type RoadmapItem } from "./roadmap-item.js";

export type DashboardPost = {
  postId: string;
  /** Title of the post. */
  title: string;
  slug: string;
  /**
   * Post content description in markdown format. **NOTE:** LogChimp does not support markdown in
   * the content description. For now, we only have added `contentMarkdown` property in the OpenAPI
   * specification.
   */
  contentMarkdown?: string;
  /**
   * ISO 8601 date-time format in UTC:
   * - Year-Month-Day
   * - 'T' separator
   * - Hour:Minute:Second
   * - Optional milliseconds (up to 3 digits)
   * - 'Z' indicating UTC timezone
   */
  createdAt: Date;
  /**
   * ISO 8601 date-time format in UTC:
   * - Year-Month-Day
   * - 'T' separator
   * - Hour:Minute:Second
   * - Optional milliseconds (up to 3 digits)
   * - 'Z' indicating UTC timezone
   */
  updatedAt: Date;
  board?: BoardItem | null;
  author: PublicUserInfo;
  roadmap?: RoadmapItem | null;
  voters: PostVote;
  slugId: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const dashboardPostSchema: Schema<DashboardPost> = s.object<DashboardPost>(
  {
    postId: s.string(),
    title: s.string(),
    slug: s.string(),
    contentMarkdown: s.optional(s.string()),
    createdAt: s.dateTime(),
    updatedAt: s.dateTime(),
    board: s.optionalNullable(s.lazy(() => boardItemSchema)),
    author: publicUserInfoSchema,
    roadmap: s.optionalNullable(s.lazy(() => roadmapItemSchema)),
    voters: postVoteSchema,
    slugId: s.string(),
  },
  { additionalProperties: s.json() },
);
