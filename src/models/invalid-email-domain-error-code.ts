import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type InvalidEmailDomainErrorCode = {
  /** @default "Invalid email domain" */
  message?: string;
  code: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const invalidEmailDomainErrorCodeSchema: Schema<InvalidEmailDomainErrorCode> =
  s.object<InvalidEmailDomainErrorCode>(
    {
      message: s.defaulted(s.string(), "Invalid email domain"),
      code: s.string(),
    },
    { additionalProperties: s.json() },
  );
