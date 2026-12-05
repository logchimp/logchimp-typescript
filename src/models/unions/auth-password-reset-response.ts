import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";
import { emailInvalidErrorCodeSchema, type EmailInvalidErrorCode } from "../email-invalid-error-code.js";
import { userNotFoundErrorCodeSchema, type UserNotFoundErrorCode } from "../user-not-found-error-code.js";

export type AuthPasswordResetResponse = EmailInvalidErrorCode | UserNotFoundErrorCode;

export const authPasswordResetResponseSchema: Schema<AuthPasswordResetResponse> =
  s.of<AuthPasswordResetResponse>(
    s.union([s.lazy(() => emailInvalidErrorCodeSchema), s.lazy(() => userNotFoundErrorCodeSchema)]),
  );
