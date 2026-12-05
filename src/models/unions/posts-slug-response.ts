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

export type PostsSlugResponse = LicenseValidationFailedErrorCode | LicenseInsufficientTierErrorCode;

export const postsSlugResponseSchema: Schema<PostsSlugResponse> = s.of<PostsSlugResponse>(
  s.union([
    s.lazy(() => licenseValidationFailedErrorCodeSchema),
    s.lazy(() => licenseInsufficientTierErrorCodeSchema),
  ]),
);
