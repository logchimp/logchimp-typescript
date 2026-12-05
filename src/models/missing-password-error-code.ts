import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/** Missing password */
export type MissingPasswordErrorCode = {
  message?: string;
  code?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const missingPasswordErrorCodeSchema: Schema<MissingPasswordErrorCode> =
  s.object<MissingPasswordErrorCode>(
    {
      message: s.optional(s.string()),
      code: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
