import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";
import { emailInvalidErrorCodeSchema, type EmailInvalidErrorCode } from "../email-invalid-error-code.js";
import {
  invalidAuthHeaderErrorCodeSchema,
  type InvalidAuthHeaderErrorCode,
} from "../invalid-auth-header-error-code.js";
import { invalidUserIdErrorCodeSchema, type InvalidUserIdErrorCode } from "../invalid-user-id-error-code.js";

export type AuthEmailVerifyResponse =
  | EmailInvalidErrorCode
  | InvalidUserIdErrorCode
  | InvalidAuthHeaderErrorCode;

export const authEmailVerifyResponseSchema: Schema<AuthEmailVerifyResponse> = s.of<AuthEmailVerifyResponse>(
  s.union([
    s.lazy(() => emailInvalidErrorCodeSchema),
    s.lazy(() => invalidUserIdErrorCodeSchema),
    s.lazy(() => invalidAuthHeaderErrorCodeSchema),
  ]),
);
