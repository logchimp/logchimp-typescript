import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { verifySchema, type Verify } from "./verify.js";

export type ValidateEmailVerificationTokenResponseBody = {
  verify: Verify;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const validateEmailVerificationTokenResponseBodySchema: Schema<ValidateEmailVerificationTokenResponseBody> =
  s.object<ValidateEmailVerificationTokenResponseBody>(
    {
      verify: verifySchema,
    },
    { additionalProperties: s.json() },
  );
