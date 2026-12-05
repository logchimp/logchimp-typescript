import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { roleItemSchema, type RoleItem } from "./role-item.js";

export type CreateRoleResponseBody = {
  role: RoleItem;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createRoleResponseBodySchema: Schema<CreateRoleResponseBody> = s.object<CreateRoleResponseBody>(
  {
    role: roleItemSchema,
  },
  { additionalProperties: s.json() },
);
