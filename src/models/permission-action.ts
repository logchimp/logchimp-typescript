import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const PermissionAction = {
  Create: "create",
  Read: "read",
  Update: "update",
  Delete: "delete",
  Destroy: "destroy",
  Assign: "assign",
  Unassign: "unassign",
  ViewInternal: "view_internal",
  CreateInternal: "create_internal",
} as const;
export type PermissionAction = (typeof PermissionAction)[keyof typeof PermissionAction] | (string & {});

export const permissionActionSchema: EnumSchema<PermissionAction> =
  s.enumOf<PermissionAction>(PermissionAction);
