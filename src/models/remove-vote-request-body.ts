import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type RemoveVoteRequestBody = {
  /** ID of the post to vote on. */
  postId: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const removeVoteRequestBodySchema: Schema<RemoveVoteRequestBody> = s.object<RemoveVoteRequestBody>(
  {
    postId: s.string(),
  },
  { additionalProperties: s.json() },
);
