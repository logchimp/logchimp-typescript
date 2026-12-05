import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { authUserInternalSchema, authUserSchema, type AuthUser } from "./auth-user.js";

export type SignupResponseBody = {
  user: AuthUser;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const signupResponseBodyProperties: s.Shape<SignupResponseBody> = {
  user: authUserInternalSchema,
};

export const signupResponseBodyInternalSchema: Schema<SignupResponseBody> = s.object<SignupResponseBody>(
  signupResponseBodyProperties,
  { additionalProperties: s.json() },
);

export const signupResponseBodySchema: Schema<SignupResponseBody> = s.lazySchema(() =>
  s.object<SignupResponseBody>(
    {
      ...signupResponseBodyProperties,
      user: authUserSchema,
    },
    { additionalProperties: s.json() },
  ),
);
