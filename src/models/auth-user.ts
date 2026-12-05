import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AuthUser = {
  /** User's unique identifier */
  userId: string;
  /** User's full name */
  name: string | null;
  /** URL of the user's avatar */
  avatar: string | null;
  /** User's username */
  username: string;
  authToken: string;
  /** Email address of the user */
  email: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const authUserProperties: s.Shape<AuthUser> = {
  userId: s.string(),
  name: s.nullable(s.string()),
  avatar: s.nullable(s.string()),
  username: s.string(),
  authToken: s.string(),
  email: s.string(),
};

export const authUserInternalSchema: Schema<AuthUser> = s.object<AuthUser>(authUserProperties, {
  additionalProperties: s.json(),
});

export const authUserSchema: Schema<AuthUser> = s.lazySchema(() =>
  s.object<AuthUser>(
    {
      ...authUserProperties,
      email: s.string().check(s.email()),
    },
    { additionalProperties: s.json() },
  ),
);
