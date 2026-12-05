import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { publicUserInfoSchema, type PublicUserInfo } from "./public-user-info.js";

export type UserVoteV2 = {
  voteId: string;
  user: PublicUserInfo;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const userVoteV2Schema: Schema<UserVoteV2> = s.object<UserVoteV2>(
  {
    voteId: s.string(),
    user: publicUserInfoSchema,
  },
  { additionalProperties: s.json() },
);
