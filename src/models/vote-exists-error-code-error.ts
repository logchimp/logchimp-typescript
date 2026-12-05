import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/** User has already voted on this post. */
export type VoteExistsErrorCodeError = {
  message?: string;
  code?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const voteExistsErrorCodeErrorSchema: Schema<VoteExistsErrorCodeError> =
  s.object<VoteExistsErrorCodeError>(
    {
      message: s.optional(s.string()),
      code: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
