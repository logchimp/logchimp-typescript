import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type LicenseGuardErrorCode = {
  /** @default "Failed to initialize license validation" */
  message?: string;
  /** @default "LICENSE_GUARD_ERROR" */
  code?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const licenseGuardErrorCodeSchema: Schema<LicenseGuardErrorCode> = s.object<LicenseGuardErrorCode>(
  {
    message: s.defaulted(s.string(), "Failed to initialize license validation"),
    code: s.defaulted(s.string(), "LICENSE_GUARD_ERROR"),
  },
  { additionalProperties: s.json() },
);
