import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type PostWithSlugId = {
  postId: string;
  /** Title of the post. */
  title?: string;
  slug: string;
  slugId: string;
  /**
   * Post content description in markdown format. **NOTE:** LogChimp does not support markdown in
   * the content description. For now, we only have added `contentMarkdown` property in the OpenAPI
   * specification.
   */
  contentMarkdown?: string | null;
  /** User's unique identifier */
  userId: string;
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
  boardId?: string;
  roadmapId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const postWithSlugIdSchema: Schema<PostWithSlugId> = s.object<PostWithSlugId>(
  {
    postId: s.string(),
    title: s.optional(s.string()),
    slug: s.string(),
    slugId: s.string(),
    contentMarkdown: s.optionalNullable(s.string()),
    userId: s.string(),
    createdAt: s.dateTime(),
    updatedAt: s.dateTime(),
    boardId: s.optional(s.string()),
    roadmapId: s.optional(s.string()),
    _keysMap: {
      roadmapId: "roadmap_id",
    },
  },
  { additionalProperties: s.json() },
);
