import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type InvalidUserIdErrorCode = {
  message: string;
  code: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const invalidUserIdErrorCodeSchema: Schema<InvalidUserIdErrorCode> = s.object<InvalidUserIdErrorCode>(
  {
    message: s.string(),
    code: s.string(),
  },
  { additionalProperties: s.json() },
);
