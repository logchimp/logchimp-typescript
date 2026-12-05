import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { siteSettingsLabsSchema, type SiteSettingsLabs } from "./site-settings-labs.js";

export type PublicSiteSettings = {
  title: string | null;
  description: string | null;
  logo: string | null;
  icon: string | null;
  accentColor: string | null;
  /**
   * @deprecated
   */
  googleAnalyticsId?: string | null;
  /** @default true */
  isPoweredBy?: boolean;
  /** Allow users to create new account. */
  allowSignup: boolean;
  /** Enable developer mode for advanced features. @default false */
  developerMode?: boolean;
  /** @default false */
  hasValidLicense?: boolean;
  labs: SiteSettingsLabs;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const publicSiteSettingsSchema: Schema<PublicSiteSettings> = s.object<PublicSiteSettings>(
  {
    title: s.nullable(s.string()),
    description: s.nullable(s.string()),
    logo: s.nullable(s.string()),
    icon: s.nullable(s.string()),
    accentColor: s.nullable(s.string()),
    googleAnalyticsId: s.optionalNullable(s.string()),
    isPoweredBy: s.defaulted(s.boolean(), true),
    allowSignup: s.boolean(),
    developerMode: s.defaulted(s.boolean(), false),
    hasValidLicense: s.defaulted(s.boolean(), false),
    labs: siteSettingsLabsSchema,
    _keysMap: {
      developerMode: "developer_mode",
    },
  },
  { additionalProperties: s.json() },
);
