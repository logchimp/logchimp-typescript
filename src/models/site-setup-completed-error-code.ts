import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type SiteSetupCompletedErrorCode = {
  /** @default "Site setup has already been completed." */
  message?: string;
  /** @default "SETUP_COMPLETED" */
  code?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const siteSetupCompletedErrorCodeSchema: Schema<SiteSetupCompletedErrorCode> =
  s.object<SiteSetupCompletedErrorCode>(
    {
      message: s.defaulted(s.string(), "Site setup has already been completed."),
      code: s.defaulted(s.string(), "SETUP_COMPLETED"),
    },
    { additionalProperties: s.json() },
  );
