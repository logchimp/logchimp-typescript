import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AssignRoleToUserResponseBodySuccess = {
  /** @default 1 */
  success?: number;
  id: string;
  name: string;
  /** Is this a system created role or not? @default false */
  isSystem?: boolean;
  userRoleId: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const assignRoleToUserResponseBodySuccessSchema: Schema<AssignRoleToUserResponseBodySuccess> =
  s.object<AssignRoleToUserResponseBodySuccess>(
    {
      success: s.defaulted(s.int(), 1),
      id: s.string(),
      name: s.string(),
      isSystem: s.defaulted(s.boolean(), false),
      userRoleId: s.string(),
      _keysMap: {
        userRoleId: "user_role_id",
      },
    },
    { additionalProperties: s.json() },
  );
