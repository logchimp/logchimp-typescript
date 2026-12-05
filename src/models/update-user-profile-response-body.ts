import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { meProfileInternalSchema, meProfileSchema, type MeProfile } from "./me-profile.js";

export type UpdateUserProfileResponseBody = {
  user: MeProfile;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const updateUserProfileResponseBodyProperties: s.Shape<UpdateUserProfileResponseBody> = {
  user: meProfileInternalSchema,
};

export const updateUserProfileResponseBodyInternalSchema: Schema<UpdateUserProfileResponseBody> =
  s.object<UpdateUserProfileResponseBody>(updateUserProfileResponseBodyProperties, {
    additionalProperties: s.json(),
  });

export const updateUserProfileResponseBodySchema: Schema<UpdateUserProfileResponseBody> = s.lazySchema(() =>
  s.object<UpdateUserProfileResponseBody>(
    {
      ...updateUserProfileResponseBodyProperties,
      user: meProfileSchema,
    },
    { additionalProperties: s.json() },
  ),
);
