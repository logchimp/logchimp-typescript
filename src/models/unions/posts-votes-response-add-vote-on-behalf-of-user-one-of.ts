import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";
import { accessDeniedErrorCodeSchema, type AccessDeniedErrorCode } from "../access-denied-error-code.js";
import { labsDisabledErrorCodeSchema, type LabsDisabledErrorCode } from "../labs-disabled-error-code.js";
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
import { userBlockedErrorCodeSchema, type UserBlockedErrorCode } from "../user-blocked-error-code.js";

export type PostsVotesResponseAddVoteOnBehalfOfUserOneOf =
  | LabsDisabledErrorCode
  | UserBlockedErrorCode
  | AccessDeniedErrorCode
  | NotEnoughPermissionErrorCode
  | PremiumFeatureRequiredErrorCode
  | LicenseValidationFailedErrorCode
  | LicenseInsufficientTierErrorCode;

export const postsVotesResponseAddVoteOnBehalfOfUserOneOfSchema: Schema<PostsVotesResponseAddVoteOnBehalfOfUserOneOf> =
  s.of<PostsVotesResponseAddVoteOnBehalfOfUserOneOf>(
    s.union([
      s.lazy(() => labsDisabledErrorCodeSchema),
      s.lazy(() => userBlockedErrorCodeSchema),
      s.lazy(() => accessDeniedErrorCodeSchema),
      s.lazy(() => notEnoughPermissionErrorCodeSchema),
      s.lazy(() => premiumFeatureRequiredErrorCodeSchema),
      s.lazy(() => licenseValidationFailedErrorCodeSchema),
      s.lazy(() => licenseInsufficientTierErrorCodeSchema),
    ]),
  );
