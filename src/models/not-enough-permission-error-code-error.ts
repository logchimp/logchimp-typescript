import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type NotEnoughPermissionErrorCodeError = {
  message: string;
  code: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const notEnoughPermissionErrorCodeErrorSchema: Schema<NotEnoughPermissionErrorCodeError> =
  s.object<NotEnoughPermissionErrorCodeError>(
    {
      message: s.string(),
      code: s.string(),
    },
    { additionalProperties: s.json() },
  );
