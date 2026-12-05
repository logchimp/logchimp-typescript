import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/** Vote has already been removed or does not exist from this post. */
export type VoteNotFoundErrorCode = {
  message: string;
  code: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const voteNotFoundErrorCodeSchema: Schema<VoteNotFoundErrorCode> = s.object<VoteNotFoundErrorCode>(
  {
    message: s.string(),
    code: s.string(),
  },
  { additionalProperties: s.json() },
);
