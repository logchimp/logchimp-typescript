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
import {
  siteSetupCompletedErrorCodeSchema,
  type SiteSetupCompletedErrorCode,
} from "../site-setup-completed-error-code.js";

export type AuthSetupResponseSiteSetup =
  | EmailDomainBlacklistedErrorCode
  | SiteSetupCompletedErrorCode
  | PremiumFeatureRequiredErrorCode
  | LicenseValidationFailedErrorCode
  | LicenseInsufficientTierErrorCode;

export const authSetupResponseSiteSetupSchema: Schema<AuthSetupResponseSiteSetup> =
  s.of<AuthSetupResponseSiteSetup>(
    s.union([
      s.lazy(() => emailDomainBlacklistedErrorCodeSchema),
      s.lazy(() => siteSetupCompletedErrorCodeSchema),
      s.lazy(() => premiumFeatureRequiredErrorCodeSchema),
      s.lazy(() => licenseValidationFailedErrorCodeSchema),
      s.lazy(() => licenseInsufficientTierErrorCodeSchema),
    ]),
  );
