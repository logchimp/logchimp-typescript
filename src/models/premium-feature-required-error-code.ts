import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type PremiumFeatureRequiredErrorCode = {
  /** @default "This feature requires a premium plan" */
  message?: string;
  /** @default "PREMIUM_FEATURE_REQUIRED" */
  code?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const premiumFeatureRequiredErrorCodeSchema: Schema<PremiumFeatureRequiredErrorCode> =
  s.object<PremiumFeatureRequiredErrorCode>(
    {
      message: s.defaulted(s.string(), "This feature requires a premium plan"),
      code: s.defaulted(s.string(), "PREMIUM_FEATURE_REQUIRED"),
    },
    { additionalProperties: s.json() },
  );
