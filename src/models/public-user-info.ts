import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type PublicUserInfo = {
  /** User's unique identifier */
  userId: string;
  /** User's full name */
  name: string | null;
  /** URL of the user's avatar */
  avatar: string | null;
  /** User's username */
  username: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const publicUserInfoSchema: Schema<PublicUserInfo> = s.object<PublicUserInfo>(
  {
    userId: s.string(),
    name: s.nullable(s.string()),
    avatar: s.nullable(s.string()),
    username: s.string(),
  },
  { additionalProperties: s.json() },
);
