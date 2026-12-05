import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AddVoteToPostRequestBody = {
  /** ID of the post to vote on. */
  postId: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const addVoteToPostRequestBodySchema: Schema<AddVoteToPostRequestBody> =
  s.object<AddVoteToPostRequestBody>(
    {
      postId: s.string(),
    },
    { additionalProperties: s.json() },
  );
