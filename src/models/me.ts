import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { permissionSchema, type Permission } from "./permission.js";

export type Me = {
  /** User's unique identifier */
  userId: string;
  /** User's full name */
  name: string | null;
  /** URL of the user's avatar */
  avatar: string | null;
  /** User's username */
  username: string;
  /** Email address of the user */
  email: string;
  /** List of permissions assigned to the user */
  permissions: Permission[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const meProperties: s.Shape<Me> = {
  userId: s.string(),
  name: s.nullable(s.string()),
  avatar: s.nullable(s.string()),
  username: s.string(),
  email: s.string(),
  permissions: s.array(s.lazy(() => permissionSchema)),
};

export const meInternalSchema: Schema<Me> = s.object<Me>(meProperties, { additionalProperties: s.json() });

export const meSchema: Schema<Me> = s.lazySchema(() =>
  s.object<Me>(
    {
      ...meProperties,
      email: s.string().check(s.email()),
    },
    { additionalProperties: s.json() },
  ),
);
