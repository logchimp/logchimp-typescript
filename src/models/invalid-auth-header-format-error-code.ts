import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type InvalidAuthHeaderFormatErrorCode = {
  /** @default "Authorization header format is 'authorization: Bearer [token]'" */
  message?: string;
  /** @default "INVALID_AUTH_HEADER_FORMAT" */
  code?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const invalidAuthHeaderFormatErrorCodeSchema: Schema<InvalidAuthHeaderFormatErrorCode> =
  s.object<InvalidAuthHeaderFormatErrorCode>(
    {
      message: s.defaulted(s.string(), "Authorization header format is 'authorization: Bearer [token]'"),
      code: s.defaulted(s.string(), "INVALID_AUTH_HEADER_FORMAT"),
    },
    { additionalProperties: s.json() },
  );
