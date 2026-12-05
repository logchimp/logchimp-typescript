import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";
import {
  assignRoleToUserResponseBodyErrorSchema,
  type AssignRoleToUserResponseBodyError,
} from "../assign-role-to-user-response-body-error.js";
import {
  assignRoleToUserResponseBodySuccessSchema,
  type AssignRoleToUserResponseBodySuccess,
} from "../assign-role-to-user-response-body-success.js";

export type AssignRoleToUserResponseBody =
  | AssignRoleToUserResponseBodySuccess
  | AssignRoleToUserResponseBodyError;

export const assignRoleToUserResponseBodySchema: Schema<AssignRoleToUserResponseBody> =
  s.of<AssignRoleToUserResponseBody>(
    s.union([
      s.lazy(() => assignRoleToUserResponseBodySuccessSchema),
      s.lazy(() => assignRoleToUserResponseBodyErrorSchema),
    ]),
  );
