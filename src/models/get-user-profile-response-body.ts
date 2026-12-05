import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { meProfileInternalSchema, meProfileSchema, type MeProfile } from "./me-profile.js";

export type GetUserProfileResponseBody = {
  user: MeProfile;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const getUserProfileResponseBodyProperties: s.Shape<GetUserProfileResponseBody> = {
  user: meProfileInternalSchema,
};

export const getUserProfileResponseBodyInternalSchema: Schema<GetUserProfileResponseBody> =
  s.object<GetUserProfileResponseBody>(getUserProfileResponseBodyProperties, {
    additionalProperties: s.json(),
  });

export const getUserProfileResponseBodySchema: Schema<GetUserProfileResponseBody> = s.lazySchema(() =>
  s.object<GetUserProfileResponseBody>(
    {
      ...getUserProfileResponseBodyProperties,
      user: meProfileSchema,
    },
    { additionalProperties: s.json() },
  ),
);
