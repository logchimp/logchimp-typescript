import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type UpdateUserProfileRequestBody = {
  name: string | null;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updateUserProfileRequestBodySchema: Schema<UpdateUserProfileRequestBody> =
  s.object<UpdateUserProfileRequestBody>(
    {
      name: s.nullable(s.string()),
    },
    { additionalProperties: s.json() },
  );
