import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";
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

export type AuthEmailValidateResponseValidateEmailVerificationToken =
  | EmailDomainBlacklistedErrorCode
  | PremiumFeatureRequiredErrorCode
  | LicenseValidationFailedErrorCode
  | LicenseInsufficientTierErrorCode;

export const authEmailValidateResponseValidateEmailVerificationTokenSchema: Schema<AuthEmailValidateResponseValidateEmailVerificationToken> =
  s.of<AuthEmailValidateResponseValidateEmailVerificationToken>(
    s.union([
      s.lazy(() => emailDomainBlacklistedErrorCodeSchema),
      s.lazy(() => premiumFeatureRequiredErrorCodeSchema),
      s.lazy(() => licenseValidationFailedErrorCodeSchema),
      s.lazy(() => licenseInsufficientTierErrorCodeSchema),
    ]),
  );
