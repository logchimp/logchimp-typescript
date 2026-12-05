import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";
import { invalidTokenErrorCodeSchema, type InvalidTokenErrorCode } from "../invalid-token-error-code.js";
import {
  missingPasswordErrorCodeSchema,
  type MissingPasswordErrorCode,
} from "../missing-password-error-code.js";
import { missingTokenErrorCodeSchema, type MissingTokenErrorCode } from "../missing-token-error-code.js";

export type AuthPasswordSetResponse =
  | MissingTokenErrorCode
  | InvalidTokenErrorCode
  | MissingPasswordErrorCode;

export const authPasswordSetResponseSchema: Schema<AuthPasswordSetResponse> = s.of<AuthPasswordSetResponse>(
  s.union([
    s.lazy(() => missingTokenErrorCodeSchema),
    s.lazy(() => invalidTokenErrorCodeSchema),
    s.lazy(() => missingPasswordErrorCodeSchema),
  ]),
);
