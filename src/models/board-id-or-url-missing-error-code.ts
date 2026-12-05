import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type BoardIdOrUrlMissingErrorCode = {
  message: string;
  code: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const boardIdOrUrlMissingErrorCodeSchema: Schema<BoardIdOrUrlMissingErrorCode> =
  s.object<BoardIdOrUrlMissingErrorCode>(
    {
      message: s.string(),
      code: s.string(),
    },
    { additionalProperties: s.json() },
  );
