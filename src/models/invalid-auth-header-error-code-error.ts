import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type InvalidAuthHeaderErrorCodeError = {
  /** @default "Authorization header missing" */
  message?: string;
  /** @default "INVALID_AUTH_HEADER" */
  code?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const invalidAuthHeaderErrorCodeErrorSchema: Schema<InvalidAuthHeaderErrorCodeError> =
  s.object<InvalidAuthHeaderErrorCodeError>(
    {
      message: s.defaulted(s.string(), "Authorization header missing"),
      code: s.defaulted(s.string(), "INVALID_AUTH_HEADER"),
    },
    { additionalProperties: s.json() },
  );
