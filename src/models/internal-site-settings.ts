import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type InternalSiteSettings = {
  /**
   * List of domains that are blocked from accessing the site. This is available from LogChimp
   * Self-Managed v0.10.0 onwards.
   */
  blockedDomains?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const internalSiteSettingsSchema: Schema<InternalSiteSettings> = s.object<InternalSiteSettings>(
  {
    blockedDomains: s.optional(s.array(s.string())),
  },
  { additionalProperties: s.json() },
);
