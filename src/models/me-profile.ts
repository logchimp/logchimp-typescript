import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type MeProfile = {
  /** User's unique identifier */
  userId: string;
  /** User's full name */
  name: string | null;
  /** User's username */
  username: string;
  /** Email address of the user */
  email: string;
  /** Indicates if the user's email is verified */
  isVerified: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const meProfileProperties: s.Shape<MeProfile> = {
  userId: s.string(),
  name: s.nullable(s.string()),
  username: s.string(),
  email: s.string(),
  isVerified: s.boolean(),
};

export const meProfileInternalSchema: Schema<MeProfile> = s.object<MeProfile>(meProfileProperties, {
  additionalProperties: s.json(),
});

export const meProfileSchema: Schema<MeProfile> = s.lazySchema(() =>
  s.object<MeProfile>(
    {
      ...meProfileProperties,
      email: s.string().check(s.email()),
    },
    { additionalProperties: s.json() },
  ),
);
