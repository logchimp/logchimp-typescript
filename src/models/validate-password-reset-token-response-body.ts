import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { resetSchema, type Reset } from "./reset.js";

export type ValidatePasswordResetTokenResponseBody = {
  reset: Reset;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const validatePasswordResetTokenResponseBodySchema: Schema<ValidatePasswordResetTokenResponseBody> =
  s.object<ValidatePasswordResetTokenResponseBody>(
    {
      reset: resetSchema,
    },
    { additionalProperties: s.json() },
  );
