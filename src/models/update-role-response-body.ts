import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { permissionSchema, type Permission } from "./permission.js";
import { roleItemSchema, type RoleItem } from "./role-item.js";

export type UpdateRoleResponseBody = {
  role: RoleItem;
  permissions: Permission[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updateRoleResponseBodySchema: Schema<UpdateRoleResponseBody> = s.object<UpdateRoleResponseBody>(
  {
    role: roleItemSchema,
    permissions: s.array(s.lazy(() => permissionSchema)),
  },
  { additionalProperties: s.json() },
);
