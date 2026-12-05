import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AssignRoleToUserResponseBodyError = {
  /** @default 0 */
  success?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const assignRoleToUserResponseBodyErrorSchema: Schema<AssignRoleToUserResponseBodyError> =
  s.object<AssignRoleToUserResponseBodyError>(
    {
      success: s.defaulted(s.int(), 0),
    },
    { additionalProperties: s.json() },
  );
