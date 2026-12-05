import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { authUserInternalSchema, authUserSchema, type AuthUser } from "./auth-user.js";

export type LoginResponseBody = {
  user: AuthUser;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const loginResponseBodyProperties: s.Shape<LoginResponseBody> = {
  user: authUserInternalSchema,
};

export const loginResponseBodyInternalSchema: Schema<LoginResponseBody> = s.object<LoginResponseBody>(
  loginResponseBodyProperties,
  { additionalProperties: s.json() },
);

export const loginResponseBodySchema: Schema<LoginResponseBody> = s.lazySchema(() =>
  s.object<LoginResponseBody>(
    {
      ...loginResponseBodyProperties,
      user: authUserSchema,
    },
    { additionalProperties: s.json() },
  ),
);
