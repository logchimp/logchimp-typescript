import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";
import {
  licenseInsufficientTierErrorCodeSchema,
  type LicenseInsufficientTierErrorCode,
} from "../license-insufficient-tier-error-code.js";
import {
  licenseValidationFailedErrorCodeSchema,
  type LicenseValidationFailedErrorCode,
} from "../license-validation-failed-error-code.js";
import {
  notEnoughPermissionErrorCodeSchema,
  type NotEnoughPermissionErrorCode,
} from "../not-enough-permission-error-code.js";
import {
  premiumFeatureRequiredErrorCodeSchema,
  type PremiumFeatureRequiredErrorCode,
} from "../premium-feature-required-error-code.js";

export type RoadmapsResponse =
  | NotEnoughPermissionErrorCode
  | PremiumFeatureRequiredErrorCode
  | LicenseValidationFailedErrorCode
  | LicenseInsufficientTierErrorCode;

export const roadmapsResponseSchema: Schema<RoadmapsResponse> = s.of<RoadmapsResponse>(
  s.union([
    s.lazy(() => notEnoughPermissionErrorCodeSchema),
    s.lazy(() => premiumFeatureRequiredErrorCodeSchema),
    s.lazy(() => licenseValidationFailedErrorCodeSchema),
    s.lazy(() => licenseInsufficientTierErrorCodeSchema),
  ]),
);
