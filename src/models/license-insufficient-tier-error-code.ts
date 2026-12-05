import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type LicenseInsufficientTierErrorCode = {
  /** @default "Need higher plan to access this feature" */
  message?: string;
  /** @default "LICENSE_INSUFFICIENT_TIER" */
  code?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const licenseInsufficientTierErrorCodeSchema: Schema<LicenseInsufficientTierErrorCode> =
  s.object<LicenseInsufficientTierErrorCode>(
    {
      message: s.defaulted(s.string(), "Need higher plan to access this feature"),
      code: s.defaulted(s.string(), "LICENSE_INSUFFICIENT_TIER"),
    },
    { additionalProperties: s.json() },
  );
