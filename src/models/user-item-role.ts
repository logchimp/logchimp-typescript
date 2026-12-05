import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/** Information about the role which is assigned to the user. */
export type UserItemRole = {
  id: string;
  name: string;
  /** Is this a system created role or not? @default false */
  isSystem?: boolean;
  userRoleId: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const userItemRoleSchema: Schema<UserItemRole> = s.object<UserItemRole>(
  {
    id: s.string(),
    name: s.string(),
    isSystem: s.defaulted(s.boolean(), false),
    userRoleId: s.string(),
    _keysMap: {
      userRoleId: "user_role_id",
    },
  },
  { additionalProperties: s.json() },
);
