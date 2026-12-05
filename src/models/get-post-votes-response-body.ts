import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { votesSchema, type Votes } from "./votes.js";

export type GetPostVotesResponseBody = {
  votes: Votes;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getPostVotesResponseBodySchema: Schema<GetPostVotesResponseBody> =
  s.object<GetPostVotesResponseBody>(
    {
      votes: votesSchema,
    },
    { additionalProperties: s.json() },
  );
