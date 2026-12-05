import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { authUserInternalSchema, authUserSchema, type AuthUser } from "./auth-user.js";

export type CreateSiteSetupResponseBody = {
  user: AuthUser;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const createSiteSetupResponseBodyProperties: s.Shape<CreateSiteSetupResponseBody> = {
  user: authUserInternalSchema,
};

export const createSiteSetupResponseBodyInternalSchema: Schema<CreateSiteSetupResponseBody> =
  s.object<CreateSiteSetupResponseBody>(createSiteSetupResponseBodyProperties, {
    additionalProperties: s.json(),
  });

export const createSiteSetupResponseBodySchema: Schema<CreateSiteSetupResponseBody> = s.lazySchema(() =>
  s.object<CreateSiteSetupResponseBody>(
    {
      ...createSiteSetupResponseBodyProperties,
      user: authUserSchema,
    },
    { additionalProperties: s.json() },
  ),
);
