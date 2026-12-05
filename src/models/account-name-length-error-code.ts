import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AccountNameLengthErrorCode = {
  message: string;
  code: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const accountNameLengthErrorCodeSchema: Schema<AccountNameLengthErrorCode> =
  s.object<AccountNameLengthErrorCode>(
    {
      message: s.string(),
      code: s.string(),
    },
    { additionalProperties: s.json() },
  );
