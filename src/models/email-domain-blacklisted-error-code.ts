import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type EmailDomainBlacklistedErrorCode = {
  /** @default "Domain not allowed" */
  message?: string;
  code: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const emailDomainBlacklistedErrorCodeSchema: Schema<EmailDomainBlacklistedErrorCode> =
  s.object<EmailDomainBlacklistedErrorCode>(
    {
      message: s.defaulted(s.string(), "Domain not allowed"),
      code: s.string(),
    },
    { additionalProperties: s.json() },
  );
