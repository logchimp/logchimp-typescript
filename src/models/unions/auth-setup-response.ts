import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";
import { emailInvalidErrorCodeSchema, type EmailInvalidErrorCode } from "../email-invalid-error-code.js";
import {
  invalidEmailDomainErrorCodeSchema,
  type InvalidEmailDomainErrorCode,
} from "../invalid-email-domain-error-code.js";
import {
  missingPasswordErrorCodeSchema,
  type MissingPasswordErrorCode,
} from "../missing-password-error-code.js";

export type AuthSetupResponse =
  | EmailInvalidErrorCode
  | InvalidEmailDomainErrorCode
  | MissingPasswordErrorCode;

export const authSetupResponseSchema: Schema<AuthSetupResponse> = s.of<AuthSetupResponse>(
  s.union([
    s.lazy(() => emailInvalidErrorCodeSchema),
    s.lazy(() => invalidEmailDomainErrorCodeSchema),
    s.lazy(() => missingPasswordErrorCodeSchema),
  ]),
);
