import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type UpdateSiteSettingsRequestBody = {
  title?: string | null;
  description?: string | null;
  logo?: string | null;
  allowSignup?: boolean;
  accentColor?: string | null;
  googleAnalyticsId?: string | null;
  developerMode?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updateSiteSettingsRequestBodySchema: Schema<UpdateSiteSettingsRequestBody> =
  s.object<UpdateSiteSettingsRequestBody>(
    {
      title: s.optionalNullable(s.string()),
      description: s.optionalNullable(s.string()),
      logo: s.optionalNullable(s.string()),
      allowSignup: s.optional(s.boolean()),
      accentColor: s.optionalNullable(s.string()),
      googleAnalyticsId: s.optionalNullable(s.string()),
      developerMode: s.optional(s.boolean()),
      _keysMap: {
        developerMode: "developer_mode",
      },
    },
    { additionalProperties: s.json() },
  );
