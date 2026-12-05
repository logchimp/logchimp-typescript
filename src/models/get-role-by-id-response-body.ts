import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { roleSchema, type Role } from "./role.js";

export type GetRoleByIdResponseBody = {
  role: Role;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getRoleByIdResponseBodySchema: Schema<GetRoleByIdResponseBody> =
  s.object<GetRoleByIdResponseBody>(
    {
      role: roleSchema,
    },
    { additionalProperties: s.json() },
  );
