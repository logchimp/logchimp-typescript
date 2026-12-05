import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type GenericApiErrorResponseBody = {
  message: string;
  code: string;
  errors?: unknown[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const genericApiErrorResponseBodySchema: Schema<GenericApiErrorResponseBody> =
  s.object<GenericApiErrorResponseBody>(
    {
      message: s.string(),
      code: s.string(),
      errors: s.optional(s.array(s.unknown())),
    },
    { additionalProperties: s.json() },
  );
