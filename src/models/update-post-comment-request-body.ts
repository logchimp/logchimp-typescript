import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/** Update post comment request body */
export type UpdatePostCommentRequestBody = {
  body: string;
  isInternal: boolean;
  /**
   * Mark the comment as spam. Requires the `commentSpamModeration` feature flag to be enabled via
   * labs settings.
   */
  isSpam: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updatePostCommentRequestBodySchema: Schema<UpdatePostCommentRequestBody> =
  s.object<UpdatePostCommentRequestBody>(
    {
      body: s.string(),
      isInternal: s.boolean(),
      isSpam: s.boolean(),
      _keysMap: {
        isInternal: "is_internal",
        isSpam: "is_spam",
      },
    },
    { additionalProperties: s.json() },
  );
