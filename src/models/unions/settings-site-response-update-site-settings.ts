import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";
import { accessDeniedErrorCodeSchema, type AccessDeniedErrorCode } from "../access-denied-error-code.js";
import { userBlockedErrorCodeSchema, type UserBlockedErrorCode } from "../user-blocked-error-code.js";

export type SettingsSiteResponseUpdateSiteSettings = UserBlockedErrorCode | AccessDeniedErrorCode;

export const settingsSiteResponseUpdateSiteSettingsSchema: Schema<SettingsSiteResponseUpdateSiteSettings> =
  s.of<SettingsSiteResponseUpdateSiteSettings>(
    s.union([s.lazy(() => userBlockedErrorCodeSchema), s.lazy(() => accessDeniedErrorCodeSchema)]),
  );
