import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type BoardItem = {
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
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const boardItemSchema: Schema<BoardItem> = s.object<BoardItem>(
  {
    boardId: s.string(),
    name: s.string(),
    color: s.string(),
    url: s.string(),
    createdAt: s.dateTime(),
  },
  { additionalProperties: s.json() },
);
