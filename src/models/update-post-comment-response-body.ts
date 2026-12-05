import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { commentItemSchema, type CommentItem } from "./comment-item.js";

export type UpdatePostCommentResponseBody = {
  comment: CommentItem;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updatePostCommentResponseBodySchema: Schema<UpdatePostCommentResponseBody> =
  s.object<UpdatePostCommentResponseBody>(
    {
      comment: commentItemSchema,
    },
    { additionalProperties: s.json() },
  );
