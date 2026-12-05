import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type LoginRequestBody = {
  email: string;
  password: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const loginRequestBodyProperties: s.Shape<LoginRequestBody> = {
  email: s.string(),
  password: s.string(),
};

export const loginRequestBodyInternalSchema: Schema<LoginRequestBody> = s.object<LoginRequestBody>(
  loginRequestBodyProperties,
  { additionalProperties: s.json() },
);

export const loginRequestBodySchema: Schema<LoginRequestBody> = s.lazySchema(() =>
  s.object<LoginRequestBody>(
    {
      ...loginRequestBodyProperties,
      email: s.string().check(s.email()),
    },
    { additionalProperties: s.json() },
  ),
);
