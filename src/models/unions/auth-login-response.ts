import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";
import { emailInvalidErrorCodeSchema, type EmailInvalidErrorCode } from "../email-invalid-error-code.js";
import {
  invalidPasswordErrorCodeSchema,
  type InvalidPasswordErrorCode,
} from "../invalid-password-error-code.js";
import { invalidUserIdErrorCodeSchema, type InvalidUserIdErrorCode } from "../invalid-user-id-error-code.js";
import {
  missingPasswordErrorCodeSchema,
  type MissingPasswordErrorCode,
} from "../missing-password-error-code.js";
import { userBlockedErrorCodeSchema, type UserBlockedErrorCode } from "../user-blocked-error-code.js";

export type AuthLoginResponse =
  | EmailInvalidErrorCode
  | InvalidUserIdErrorCode
  | UserBlockedErrorCode
  | MissingPasswordErrorCode
  | InvalidPasswordErrorCode;

export const authLoginResponseSchema: Schema<AuthLoginResponse> = s.of<AuthLoginResponse>(
  s.union([
    s.lazy(() => emailInvalidErrorCodeSchema),
    s.lazy(() => invalidUserIdErrorCodeSchema),
    s.lazy(() => userBlockedErrorCodeSchema),
    s.lazy(() => missingPasswordErrorCodeSchema),
    s.lazy(() => invalidPasswordErrorCodeSchema),
  ]),
);
