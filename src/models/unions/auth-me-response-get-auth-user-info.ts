import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";
import { accessDeniedErrorCodeSchema, type AccessDeniedErrorCode } from "../access-denied-error-code.js";
import { userBlockedErrorCodeSchema, type UserBlockedErrorCode } from "../user-blocked-error-code.js";

export type AuthMeResponseGetAuthUserInfo = UserBlockedErrorCode | AccessDeniedErrorCode;

export const authMeResponseGetAuthUserInfoSchema: Schema<AuthMeResponseGetAuthUserInfo> =
  s.of<AuthMeResponseGetAuthUserInfo>(
    s.union([s.lazy(() => userBlockedErrorCodeSchema), s.lazy(() => accessDeniedErrorCodeSchema)]),
  );
