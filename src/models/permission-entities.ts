import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const PermissionEntities = {
  Post: "post",
  Board: "board",
  Roadmap: "roadmap",
  Vote: "vote",
  Comment: "comment",
  Dashboard: "dashboard",
  Role: "role",
  Settings: "settings",
} as const;
export type PermissionEntities = (typeof PermissionEntities)[keyof typeof PermissionEntities] | (string & {});

export const permissionEntitiesSchema: EnumSchema<PermissionEntities> =
  s.enumOf<PermissionEntities>(PermissionEntities);
