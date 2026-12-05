import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type MissingTokenErrorCode = {
  message: string;
  /** @default "MISSING_TOKEN" */
  code?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const missingTokenErrorCodeSchema: Schema<MissingTokenErrorCode> = s.object<MissingTokenErrorCode>(
  {
    message: s.string(),
    code: s.defaulted(s.string(), "MISSING_TOKEN"),
  },
  { additionalProperties: s.json() },
);
