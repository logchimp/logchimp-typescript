import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type PostNotFoundErrorCodeError = {
  message: string;
  code: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const postNotFoundErrorCodeErrorSchema: Schema<PostNotFoundErrorCodeError> =
  s.object<PostNotFoundErrorCodeError>(
    {
      message: s.string(),
      code: s.string(),
    },
    { additionalProperties: s.json() },
  );
