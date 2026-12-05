import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ValidateEmailVerificationTokenRequestBody = {
  /** Email verification token */
  token: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const validateEmailVerificationTokenRequestBodySchema: Schema<ValidateEmailVerificationTokenRequestBody> =
  s.object<ValidateEmailVerificationTokenRequestBody>(
    {
      token: s.string(),
    },
    { additionalProperties: s.json() },
  );
