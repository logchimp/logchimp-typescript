import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CommentItem = {
  id: string;
  body: string;
  isEdited: boolean;
  isInternal: boolean;
  /** Mark the comment as spam. */
  isSpam: boolean;
  parentId: string | null;
  /**
   * ISO 8601 date-time format in UTC:
   * - Year-Month-Day
   * - 'T' separator
   * - Hour:Minute:Second
   * - Optional milliseconds (up to 3 digits)
   * - 'Z' indicating UTC timezone
   */
  createdAt: Date;
  /**
   * ISO 8601 date-time format in UTC:
   * - Year-Month-Day
   * - 'T' separator
   * - Hour:Minute:Second
   * - Optional milliseconds (up to 3 digits)
   * - 'Z' indicating UTC timezone
   */
  updatedAt: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const commentItemSchema: Schema<CommentItem> = s.object<CommentItem>(
  {
    id: s.string(),
    body: s.string(),
    isEdited: s.boolean(),
    isInternal: s.boolean(),
    isSpam: s.boolean(),
    parentId: s.nullable(s.string()),
    createdAt: s.dateTime(),
    updatedAt: s.dateTime(),
    _keysMap: {
      isEdited: "is_edited",
      isInternal: "is_internal",
      isSpam: "is_spam",
      parentId: "parent_id",
      createdAt: "created_at",
      updatedAt: "updated_at",
    },
  },
  { additionalProperties: s.json() },
);
