import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type PostInfo = {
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
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const postInfoSchema: Schema<PostInfo> = s.object<PostInfo>(
  {
    postId: s.string(),
    title: s.string(),
    slug: s.string(),
    contentMarkdown: s.optional(s.string()),
    createdAt: s.dateTime(),
    updatedAt: s.dateTime(),
  },
  { additionalProperties: s.json() },
);
