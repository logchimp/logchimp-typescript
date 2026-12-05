import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type UserVote = {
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
  name?: string;
  username: string;
  avatar: string | null;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const userVoteSchema: Schema<UserVote> = s.object<UserVote>(
  {
    voteId: s.string(),
    userId: s.string(),
    postId: s.string(),
    createdAt: s.dateTime(),
    name: s.optional(s.string()),
    username: s.string(),
    avatar: s.nullable(s.string()),
  },
  { additionalProperties: s.json() },
);
