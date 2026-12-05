import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";
import { invalidTokenErrorCodeSchema, type InvalidTokenErrorCode } from "../invalid-token-error-code.js";
import { missingTokenErrorCodeSchema, type MissingTokenErrorCode } from "../missing-token-error-code.js";

export type AuthPasswordValidateTokenResponse = MissingTokenErrorCode | InvalidTokenErrorCode;

export const authPasswordValidateTokenResponseSchema: Schema<AuthPasswordValidateTokenResponse> =
  s.of<AuthPasswordValidateTokenResponse>(
    s.union([s.lazy(() => missingTokenErrorCodeSchema), s.lazy(() => invalidTokenErrorCodeSchema)]),
  );
