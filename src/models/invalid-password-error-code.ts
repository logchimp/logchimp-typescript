import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/** Incorrect password */
export type InvalidPasswordErrorCode = {
  message?: string;
  code?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const invalidPasswordErrorCodeSchema: Schema<InvalidPasswordErrorCode> =
  s.object<InvalidPasswordErrorCode>(
    {
      message: s.optional(s.string()),
      code: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
