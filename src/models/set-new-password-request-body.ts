import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type SetNewPasswordRequestBody = {
  /** Password reset token */
  token: string;
  /** New password */
  password: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const setNewPasswordRequestBodySchema: Schema<SetNewPasswordRequestBody> =
  s.object<SetNewPasswordRequestBody>(
    {
      token: s.string(),
      password: s.string(),
    },
    { additionalProperties: s.json() },
  );
