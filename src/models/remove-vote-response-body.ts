import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { postVoteSchema, type PostVote } from "./post-vote.js";

export type RemoveVoteResponseBody = {
  voters: PostVote;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const removeVoteResponseBodySchema: Schema<RemoveVoteResponseBody> = s.object<RemoveVoteResponseBody>(
  {
    voters: postVoteSchema,
  },
  { additionalProperties: s.json() },
);
