import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type SignupNotAllowedErrorCode = {
  /** @default "You do not have permission to perform this action." */
  message?: string;
  code: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const signupNotAllowedErrorCodeSchema: Schema<SignupNotAllowedErrorCode> =
  s.object<SignupNotAllowedErrorCode>(
    {
      message: s.defaulted(s.string(), "You do not have permission to perform this action."),
      code: s.string(),
    },
    { additionalProperties: s.json() },
  );
