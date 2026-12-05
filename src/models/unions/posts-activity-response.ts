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

export type PostsActivityResponse = LicenseValidationFailedErrorCode | LicenseInsufficientTierErrorCode;

export const postsActivityResponseSchema: Schema<PostsActivityResponse> = s.of<PostsActivityResponse>(
  s.union([
    s.lazy(() => licenseValidationFailedErrorCodeSchema),
    s.lazy(() => licenseInsufficientTierErrorCodeSchema),
  ]),
);
