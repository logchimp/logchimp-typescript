import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";
import { accessDeniedErrorCodeSchema, type AccessDeniedErrorCode } from "../access-denied-error-code.js";
import {
  emailDomainBlacklistedErrorCodeSchema,
  type EmailDomainBlacklistedErrorCode,
} from "../email-domain-blacklisted-error-code.js";
import {
  licenseInsufficientTierErrorCodeSchema,
  type LicenseInsufficientTierErrorCode,
} from "../license-insufficient-tier-error-code.js";
import {
  licenseValidationFailedErrorCodeSchema,
  type LicenseValidationFailedErrorCode,
} from "../license-validation-failed-error-code.js";
import {
  premiumFeatureRequiredErrorCodeSchema,
  type PremiumFeatureRequiredErrorCode,
} from "../premium-feature-required-error-code.js";
import { userBlockedErrorCodeSchema, type UserBlockedErrorCode } from "../user-blocked-error-code.js";

export type AuthEmailVerifyResponseSendVerificationEmail =
  | UserBlockedErrorCode
  | AccessDeniedErrorCode
  | EmailDomainBlacklistedErrorCode
  | PremiumFeatureRequiredErrorCode
  | LicenseValidationFailedErrorCode
  | LicenseInsufficientTierErrorCode;

export const authEmailVerifyResponseSendVerificationEmailSchema: Schema<AuthEmailVerifyResponseSendVerificationEmail> =
  s.of<AuthEmailVerifyResponseSendVerificationEmail>(
    s.union([
      s.lazy(() => userBlockedErrorCodeSchema),
      s.lazy(() => accessDeniedErrorCodeSchema),
      s.lazy(() => emailDomainBlacklistedErrorCodeSchema),
      s.lazy(() => premiumFeatureRequiredErrorCodeSchema),
      s.lazy(() => licenseValidationFailedErrorCodeSchema),
      s.lazy(() => licenseInsufficientTierErrorCodeSchema),
    ]),
  );
