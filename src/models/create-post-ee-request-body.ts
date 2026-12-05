import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CreatePostEeRequestBody = {
  /** Title of the post. */
  title: string;
  /**
   * Post content description.
   *
   * **NOTE:** LogChimp does not support markdown in post description.
   */
  contentMarkdown?: string;
  boardId?: string;
  roadmapId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createPostEeRequestBodySchema: Schema<CreatePostEeRequestBody> =
  s.object<CreatePostEeRequestBody>(
    {
      title: s.string(),
      contentMarkdown: s.optional(s.string()),
      boardId: s.optional(s.string()),
      roadmapId: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
