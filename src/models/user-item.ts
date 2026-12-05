import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { userItemRoleSchema, type UserItemRole } from "./user-item-role.js";

/** User item of users who have on LogChimp */
export type UserItem = {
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
  /** Total number of votes aggregates from the posts. @default 0 */
  votes?: number;
  /** Total number of posts. @default 0 */
  posts?: number;
  /** List of roles the user is assigned to. */
  roles: UserItemRole[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const userItemSchema: Schema<UserItem> = s.object<UserItem>(
  {
    userId: s.string(),
    name: s.nullable(s.string()),
    avatar: s.nullable(s.string()),
    username: s.string(),
    email: s.string(),
    isVerified: s.boolean(),
    votes: s.defaulted(s.int(), 0),
    posts: s.defaulted(s.int(), 0),
    roles: s.array(s.lazy(() => userItemRoleSchema)),
  },
  { additionalProperties: s.json() },
);
