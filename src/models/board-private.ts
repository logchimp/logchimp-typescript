import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type BoardPrivate = {
  boardId: string;
  name: string;
  color: string;
  url: string;
  /**
   * ISO 8601 date-time format in UTC:
   * - Year-Month-Day
   * - 'T' separator
   * - Hour:Minute:Second
   * - Optional milliseconds (up to 3 digits)
   * - 'Z' indicating UTC timezone
   */
  createdAt: Date;
  /** @default 0 */
  postCount?: number;
  /** Display this board publicly */
  display?: boolean;
  /** @default false */
  viewVoters?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const boardPrivateSchema: Schema<BoardPrivate> = s.object<BoardPrivate>(
  {
    boardId: s.string(),
    name: s.string(),
    color: s.string(),
    url: s.string(),
    createdAt: s.dateTime(),
    postCount: s.defaulted(s.int(), 0),
    display: s.optional(s.boolean()),
    viewVoters: s.defaulted(s.boolean(), false),
    _keysMap: {
      postCount: "post_count",
      viewVoters: "view_voters",
    },
  },
  { additionalProperties: s.json() },
);
