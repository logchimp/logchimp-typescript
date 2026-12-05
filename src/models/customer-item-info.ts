import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CustomerItemInfo = {
  /** User's unique identifier */
  userId: string;
  /** User's full name */
  name: string | null;
  /** URL of the user's avatar */
  avatar: string | null;
  /** User's username */
  username: string;
  email: string;
  isVerified: boolean;
  isOwner: boolean;
  isBlocked: boolean;
  notes: string | null;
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

export const customerItemInfoSchema: Schema<CustomerItemInfo> = s.object<CustomerItemInfo>(
  {
    userId: s.string(),
    name: s.nullable(s.string()),
    avatar: s.nullable(s.string()),
    username: s.string(),
    email: s.string(),
    isVerified: s.boolean(),
    isOwner: s.boolean(),
    isBlocked: s.boolean(),
    notes: s.nullable(s.string()),
    createdAt: s.dateTime(),
  },
  { additionalProperties: s.json() },
);
