import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";
import {
  invalidAuthHeaderErrorCodeSchema,
  type InvalidAuthHeaderErrorCode,
} from "../invalid-auth-header-error-code.js";
import { invalidRoleIdErrorCodeSchema, type InvalidRoleIdErrorCode } from "../invalid-role-id-error-code.js";

export type RolesUsersResponse = InvalidRoleIdErrorCode | InvalidAuthHeaderErrorCode;

export const rolesUsersResponseSchema: Schema<RolesUsersResponse> = s.of<RolesUsersResponse>(
  s.union([s.lazy(() => invalidRoleIdErrorCodeSchema), s.lazy(() => invalidAuthHeaderErrorCodeSchema)]),
);
