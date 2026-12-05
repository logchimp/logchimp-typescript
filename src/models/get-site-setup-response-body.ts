import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type GetSiteSetupResponseBody = {
  /** Is LogChimp onboarding completed? */
  isSetup?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getSiteSetupResponseBodySchema: Schema<GetSiteSetupResponseBody> =
  s.object<GetSiteSetupResponseBody>(
    {
      isSetup: s.optional(s.boolean()),
      _keysMap: {
        isSetup: "is_setup",
      },
    },
    { additionalProperties: s.json() },
  );
