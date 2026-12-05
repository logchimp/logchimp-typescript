import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";
import { accessDeniedErrorCodeSchema, type AccessDeniedErrorCode } from "../access-denied-error-code.js";
import {
  boardIdMissingErrorCodeSchema,
  type BoardIdMissingErrorCode,
} from "../board-id-missing-error-code.js";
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

export type BoardsResponseDeleteBoard =
  | UserBlockedErrorCode
  | NotEnoughPermissionErrorCode
  | BoardIdMissingErrorCode
  | AccessDeniedErrorCode
  | PremiumFeatureRequiredErrorCode
  | LicenseValidationFailedErrorCode
  | LicenseInsufficientTierErrorCode;

export const boardsResponseDeleteBoardSchema: Schema<BoardsResponseDeleteBoard> =
  s.of<BoardsResponseDeleteBoard>(
    s.union([
      s.lazy(() => userBlockedErrorCodeSchema),
      s.lazy(() => notEnoughPermissionErrorCodeSchema),
      s.lazy(() => boardIdMissingErrorCodeSchema),
      s.lazy(() => accessDeniedErrorCodeSchema),
      s.lazy(() => premiumFeatureRequiredErrorCodeSchema),
      s.lazy(() => licenseValidationFailedErrorCodeSchema),
      s.lazy(() => licenseInsufficientTierErrorCodeSchema),
    ]),
  );
