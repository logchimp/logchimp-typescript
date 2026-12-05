import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { siteSettingsSchema, type SiteSettings } from "./site-settings.js";

export type UpdateSiteSettingsResponseBody = {
  settings: SiteSettings;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updateSiteSettingsResponseBodySchema: Schema<UpdateSiteSettingsResponseBody> =
  s.object<UpdateSiteSettingsResponseBody>(
    {
      settings: siteSettingsSchema,
    },
    { additionalProperties: s.json() },
  );
