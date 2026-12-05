import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CurrentUserVote = {
  voteId: string;
  /** User's unique identifier */
  userId: string;
  postId: string;
  /**
   * ISO 8601 date-time format in UTC:
   * - Year-Month-Day
   * - 'T' separator
   * - Hour:Minute:Second
   * - Optional milliseconds (up to 3 digits)
   * - 'Z' indicating UTC timezone
   */
  createdAt: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const currentUserVoteSchema: Schema<CurrentUserVote> = s.object<CurrentUserVote>(
  {
    voteId: s.string(),
    userId: s.string(),
    postId: s.string(),
    createdAt: s.dateTime(),
  },
  { additionalProperties: s.json() },
);
