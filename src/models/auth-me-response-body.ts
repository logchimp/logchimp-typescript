import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { meInternalSchema, meSchema, type Me } from "./me.js";

export type AuthMeResponseBody = {
  user: Me;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const authMeResponseBodyProperties: s.Shape<AuthMeResponseBody> = {
  user: meInternalSchema,
};

export const authMeResponseBodyInternalSchema: Schema<AuthMeResponseBody> = s.object<AuthMeResponseBody>(
  authMeResponseBodyProperties,
  { additionalProperties: s.json() },
);

export const authMeResponseBodySchema: Schema<AuthMeResponseBody> = s.lazySchema(() =>
  s.object<AuthMeResponseBody>(
    {
      ...authMeResponseBodyProperties,
      user: meSchema,
    },
    { additionalProperties: s.json() },
  ),
);
