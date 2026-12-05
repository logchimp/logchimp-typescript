import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type EmailVerifiedErrorCodeError = {
  message: string;
  /** @default "EMAIL_VERIFIED" */
  code?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const emailVerifiedErrorCodeErrorSchema: Schema<EmailVerifiedErrorCodeError> =
  s.object<EmailVerifiedErrorCodeError>(
    {
      message: s.string(),
      code: s.defaulted(s.string(), "EMAIL_VERIFIED"),
    },
    { additionalProperties: s.json() },
  );
