import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";
import { accessDeniedErrorCodeSchema, type AccessDeniedErrorCode } from "../access-denied-error-code.js";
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
import { userBlockedErrorCodeSchema, type UserBlockedErrorCode } from "../user-blocked-error-code.js";

export type PostsVotesResponse =
  | UserBlockedErrorCode
  | AccessDeniedErrorCode
  | NotEnoughPermissionErrorCode
  | LicenseValidationFailedErrorCode
  | LicenseInsufficientTierErrorCode;

export const postsVotesResponseSchema: Schema<PostsVotesResponse> = s.of<PostsVotesResponse>(
  s.union([
    s.lazy(() => userBlockedErrorCodeSchema),
    s.lazy(() => accessDeniedErrorCodeSchema),
    s.lazy(() => notEnoughPermissionErrorCodeSchema),
    s.lazy(() => licenseValidationFailedErrorCodeSchema),
    s.lazy(() => licenseInsufficientTierErrorCodeSchema),
  ]),
);
