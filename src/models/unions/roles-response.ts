import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";
import {
  authorizationFailedErrorCodeSchema,
  type AuthorizationFailedErrorCode,
} from "../authorization-failed-error-code.js";
import {
  invalidAuthHeaderFormatErrorCodeSchema,
  type InvalidAuthHeaderFormatErrorCode,
} from "../invalid-auth-header-format-error-code.js";
import { invalidTokenErrorCodeSchema, type InvalidTokenErrorCode } from "../invalid-token-error-code.js";

export type RolesResponse =
  | InvalidTokenErrorCode
  | AuthorizationFailedErrorCode
  | InvalidAuthHeaderFormatErrorCode;

export const rolesResponseSchema: Schema<RolesResponse> = s.of<RolesResponse>(
  s.union([
    s.lazy(() => invalidTokenErrorCodeSchema),
    s.lazy(() => authorizationFailedErrorCodeSchema),
    s.lazy(() => invalidAuthHeaderFormatErrorCodeSchema),
  ]),
);
