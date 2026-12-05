import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";
import { emailInvalidErrorCodeSchema, type EmailInvalidErrorCode } from "../email-invalid-error-code.js";
import {
  mailConfigurationMissingErrorCodeSchema,
  type MailConfigurationMissingErrorCode,
} from "../mail-configuration-missing-error-code.js";
import {
  missingPasswordErrorCodeSchema,
  type MissingPasswordErrorCode,
} from "../missing-password-error-code.js";
import {
  signupNotAllowedErrorCodeSchema,
  type SignupNotAllowedErrorCode,
} from "../signup-not-allowed-error-code.js";

export type AuthSignupResponse =
  | MailConfigurationMissingErrorCode
  | EmailInvalidErrorCode
  | SignupNotAllowedErrorCode
  | MissingPasswordErrorCode;

export const authSignupResponseSchema: Schema<AuthSignupResponse> = s.of<AuthSignupResponse>(
  s.union([
    s.lazy(() => mailConfigurationMissingErrorCodeSchema),
    s.lazy(() => emailInvalidErrorCodeSchema),
    s.lazy(() => signupNotAllowedErrorCodeSchema),
    s.lazy(() => missingPasswordErrorCodeSchema),
  ]),
);
