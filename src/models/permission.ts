import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * V1 follows a simple "resource:action" format. V2 follows a granular "resource:action:scope"
 * format.
 */
export const Permission = {
  PostRead: "post:read",
  PostCreate: "post:create",
  PostUpdate: "post:update",
  PostDestroy: "post:destroy",
  BoardRead: "board:read",
  BoardCreate: "board:create",
  BoardUpdate: "board:update",
  BoardDestroy: "board:destroy",
  BoardAssign: "board:assign",
  BoardUnassign: "board:unassign",
  VoteCreate: "vote:create",
  VoteDestroy: "vote:destroy",
  VoteAssign: "vote:assign",
  VoteUnassign: "vote:unassign",
  RoadmapRead: "roadmap:read",
  RoadmapCreate: "roadmap:create",
  RoadmapUpdate: "roadmap:update",
  RoadmapDestroy: "roadmap:destroy",
  RoadmapAssign: "roadmap:assign",
  RoadmapUnassign: "roadmap:unassign",
  CommentCreate: "comment:create",
  CommentCreateInternal: "comment:create_internal",
  CommentUpdateOwn: "comment:update:own",
  CommentUpdateAny: "comment:update:any",
  CommentDeleteOwn: "comment:delete:own",
  CommentDeleteAny: "comment:delete:any",
  CommentViewInternal: "comment:view_internal",
  DashboardRead: "dashboard:read",
  RoleRead: "role:read",
  RoleCreate: "role:create",
  RoleUpdate: "role:update",
  RoleDestroy: "role:destroy",
  RoleAssign: "role:assign",
  RoleUnassign: "role:unassign",
  SettingsRead: "settings:read",
  SettingsUpdate: "settings:update",
} as const;
export type Permission = (typeof Permission)[keyof typeof Permission] | (string & {});

export const permissionSchema: EnumSchema<Permission> = s.enumOf<Permission>(Permission);
