import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { currentUserVoteSchema, type CurrentUserVote } from "./current-user-vote.js";
import { userVoteSchema, type UserVote } from "./user-vote.js";

export type PostVote = {
  votes: UserVote[];
  votesCount: number;
  viewerVote?: CurrentUserVote;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const postVoteSchema: Schema<PostVote> = s.object<PostVote>(
  {
    votes: s.array(s.lazy(() => userVoteSchema)),
    votesCount: s.float64(),
    viewerVote: s.optional(s.lazy(() => currentUserVoteSchema)),
  },
  { additionalProperties: s.json() },
);
