import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type LicenseValidationFailedErrorCodeError = {
  /** @default "LogChimp license validation failed" */
  message?: string;
  /** @default "LICENSE_VALIDATION_FAILED" */
  code?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const licenseValidationFailedErrorCodeErrorSchema: Schema<LicenseValidationFailedErrorCodeError> =
  s.object<LicenseValidationFailedErrorCodeError>(
    {
      message: s.defaulted(s.string(), "LogChimp license validation failed"),
      code: s.defaulted(s.string(), "LICENSE_VALIDATION_FAILED"),
    },
    { additionalProperties: s.json() },
  );
