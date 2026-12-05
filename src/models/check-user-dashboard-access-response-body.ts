import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CheckUserDashboardAccessResponseBody = {
  access: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const checkUserDashboardAccessResponseBodySchema: Schema<CheckUserDashboardAccessResponseBody> =
  s.object<CheckUserDashboardAccessResponseBody>(
    {
      access: s.boolean(),
    },
    { additionalProperties: s.json() },
  );
