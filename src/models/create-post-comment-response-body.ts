import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { postActivityItemSchema, type PostActivityItem } from "./post-activity-item.js";

export type CreatePostCommentResponseBody = {
  activity: PostActivityItem;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createPostCommentResponseBodySchema: Schema<CreatePostCommentResponseBody> =
  s.object<CreatePostCommentResponseBody>(
    {
      activity: postActivityItemSchema,
    },
    { additionalProperties: s.json() },
  );
