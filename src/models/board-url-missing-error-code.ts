import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type BoardUrlMissingErrorCode = {
  message: string;
  /** @default "BOARD_URL_MISSING" */
  code?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const boardUrlMissingErrorCodeSchema: Schema<BoardUrlMissingErrorCode> =
  s.object<BoardUrlMissingErrorCode>(
    {
      message: s.string(),
      code: s.defaulted(s.string(), "BOARD_URL_MISSING"),
    },
    { additionalProperties: s.json() },
  );
