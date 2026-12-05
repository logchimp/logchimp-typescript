import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CheckLicenseControllerResponseBody = {
  status: string;
  hierarchy: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const checkLicenseControllerResponseBodySchema: Schema<CheckLicenseControllerResponseBody> =
  s.object<CheckLicenseControllerResponseBody>(
    {
      status: s.string(),
      hierarchy: s.int(),
    },
    { additionalProperties: s.json() },
  );
