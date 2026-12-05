import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";
import { invalidTokenErrorCodeSchema, type InvalidTokenErrorCode } from "../invalid-token-error-code.js";
import { missingTokenErrorCodeSchema, type MissingTokenErrorCode } from "../missing-token-error-code.js";

export type AuthEmailValidateResponse = MissingTokenErrorCode | InvalidTokenErrorCode;

export const authEmailValidateResponseSchema: Schema<AuthEmailValidateResponse> =
  s.of<AuthEmailValidateResponse>(
    s.union([s.lazy(() => missingTokenErrorCodeSchema), s.lazy(() => invalidTokenErrorCodeSchema)]),
  );
