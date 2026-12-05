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

export type PostsGetResponseFilterPostsOneOfFilterPosts =
  | LicenseValidationFailedErrorCode
  | LicenseInsufficientTierErrorCode;

export const postsGetResponseFilterPostsOneOfFilterPostsSchema: Schema<PostsGetResponseFilterPostsOneOfFilterPosts> =
  s.of<PostsGetResponseFilterPostsOneOfFilterPosts>(
    s.union([
      s.lazy(() => licenseValidationFailedErrorCodeSchema),
      s.lazy(() => licenseInsufficientTierErrorCodeSchema),
    ]),
  );
