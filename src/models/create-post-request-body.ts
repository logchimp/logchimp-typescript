import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CreatePostRequestBody = {
  /** Title of the post. */
  title: string;
  /**
   * Post content description.
   *
   * **NOTE:** LogChimp does not support markdown in post description.
   */
  contentMarkdown?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createPostRequestBodySchema: Schema<CreatePostRequestBody> = s.object<CreatePostRequestBody>(
  {
    title: s.string(),
    contentMarkdown: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
