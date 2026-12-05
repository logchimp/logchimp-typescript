import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { commentItemSchema, type CommentItem } from "./comment-item.js";
import { publicUserInfoSchema, type PublicUserInfo } from "./public-user-info.js";

export type PostActivityItem = {
  id: string;
  /**
   * ISO 8601 date-time format in UTC:
   * - Year-Month-Day
   * - 'T' separator
   * - Hour:Minute:Second
   * - Optional milliseconds (up to 3 digits)
   * - 'Z' indicating UTC timezone
   */
  createdAt: Date;
  /** @default "comment" */
  type?: "comment";
  author: PublicUserInfo;
  comment: CommentItem;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const postActivityItemSchema: Schema<PostActivityItem> = s.object<PostActivityItem>(
  {
    id: s.string(),
    createdAt: s.dateTime(),
    type: s.defaulted(s.literal("comment"), "comment"),
    author: publicUserInfoSchema,
    comment: commentItemSchema,
    _keysMap: {
      createdAt: "created_at",
    },
  },
  { additionalProperties: s.json() },
);
