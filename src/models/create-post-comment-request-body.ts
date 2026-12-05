import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/** Create post comment request body */
export type CreatePostCommentRequestBody = {
  body: string;
  isInternal: boolean;
  /** Comment ID of the parent comment. */
  parentId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createPostCommentRequestBodySchema: Schema<CreatePostCommentRequestBody> =
  s.object<CreatePostCommentRequestBody>(
    {
      body: s.string(),
      isInternal: s.boolean(),
      parentId: s.optional(s.string()),
      _keysMap: {
        isInternal: "is_internal",
        parentId: "parent_id",
      },
    },
    { additionalProperties: s.json() },
  );
