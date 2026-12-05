import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { siteSettingsLabsSchema, type SiteSettingsLabs } from "./site-settings-labs.js";

export type UpdateSiteSettingsLabsResponseBody = {
  labs: SiteSettingsLabs;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updateSiteSettingsLabsResponseBodySchema: Schema<UpdateSiteSettingsLabsResponseBody> =
  s.object<UpdateSiteSettingsLabsResponseBody>(
    {
      labs: siteSettingsLabsSchema,
    },
    { additionalProperties: s.json() },
  );
