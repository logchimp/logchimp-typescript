import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Reset = {
  valid: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const resetSchema: Schema<Reset> = s.object<Reset>(
  {
    valid: s.boolean(),
  },
  { additionalProperties: s.json() },
);
