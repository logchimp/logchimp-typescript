import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type SendPasswordResetEmailRequestBody = {
  /** Email address of the user */
  email: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const sendPasswordResetEmailRequestBodySchema: Schema<SendPasswordResetEmailRequestBody> =
  s.object<SendPasswordResetEmailRequestBody>(
    {
      email: s.string(),
    },
    { additionalProperties: s.json() },
  );
