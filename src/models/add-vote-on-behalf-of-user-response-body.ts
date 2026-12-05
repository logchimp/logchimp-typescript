import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { userVoteV2Schema, type UserVoteV2 } from "./user-vote-v2.js";

export type AddVoteOnBehalfOfUserResponseBody = {
  vote: UserVoteV2;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const addVoteOnBehalfOfUserResponseBodySchema: Schema<AddVoteOnBehalfOfUserResponseBody> =
  s.object<AddVoteOnBehalfOfUserResponseBody>(
    {
      vote: userVoteV2Schema,
    },
    { additionalProperties: s.json() },
  );
