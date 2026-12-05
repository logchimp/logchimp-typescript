import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ValidatePasswordResetTokenRequestBody = {
  /** Password reset token */
  token: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const validatePasswordResetTokenRequestBodySchema: Schema<ValidatePasswordResetTokenRequestBody> =
  s.object<ValidatePasswordResetTokenRequestBody>(
    {
      token: s.string(),
    },
    { additionalProperties: s.json() },
  );
