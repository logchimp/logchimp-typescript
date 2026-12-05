import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { permissionSchema, type Permission } from "./permission.js";

export type UpdateRoleRequestBody = {
  id: string;
  name: string;
  description: string | null;
  permissions?: Permission[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updateRoleRequestBodySchema: Schema<UpdateRoleRequestBody> = s.object<UpdateRoleRequestBody>(
  {
    id: s.string(),
    name: s.string(),
    description: s.nullable(s.string()),
    permissions: s.optional(s.array(s.lazy(() => permissionSchema))),
  },
  { additionalProperties: s.json() },
);
