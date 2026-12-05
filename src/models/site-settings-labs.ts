import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type SiteSettingsLabs = {
  /** Allow users to vote on behalf of others. @default false */
  voteOnBehalf?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const siteSettingsLabsSchema: Schema<SiteSettingsLabs> = s.object<SiteSettingsLabs>(
  {
    voteOnBehalf: s.defaulted(s.boolean(), false),
  },
  { additionalProperties: s.json() },
);
