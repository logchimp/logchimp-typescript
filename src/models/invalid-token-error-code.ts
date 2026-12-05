import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type InvalidTokenErrorCode = {
  /** @default "Invalid token" */
  message?: string;
  /** @default "INVALID_TOKEN" */
  code?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const invalidTokenErrorCodeSchema: Schema<InvalidTokenErrorCode> = s.object<InvalidTokenErrorCode>(
  {
    message: s.defaulted(s.string(), "Invalid token"),
    code: s.defaulted(s.string(), "INVALID_TOKEN"),
  },
  { additionalProperties: s.json() },
);
