import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { resetWithSuccessSchema, type ResetWithSuccess } from "./reset-with-success.js";

export type SetNewPasswordResponseBody = {
  reset: ResetWithSuccess;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const setNewPasswordResponseBodySchema: Schema<SetNewPasswordResponseBody> =
  s.object<SetNewPasswordResponseBody>(
    {
      reset: resetWithSuccessSchema,
    },
    { additionalProperties: s.json() },
  );
