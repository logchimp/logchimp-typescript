import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const PermissionScope = {
  None: "none",
  Own: "own",
  Any: "any",
} as const;
export type PermissionScope = (typeof PermissionScope)[keyof typeof PermissionScope] | (string & {});

export const permissionScopeSchema: EnumSchema<PermissionScope> = s.enumOf<PermissionScope>(PermissionScope);
