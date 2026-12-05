import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type MailConfigurationMissingErrorCode = {
  message: string;
  code: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const mailConfigurationMissingErrorCodeSchema: Schema<MailConfigurationMissingErrorCode> =
  s.object<MailConfigurationMissingErrorCode>(
    {
      message: s.string(),
      code: s.string(),
    },
    { additionalProperties: s.json() },
  );
