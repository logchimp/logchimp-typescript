import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { permissionSchema, type Permission } from "./permission.js";

export type Role = {
  id: string;
  name: string;
  description: string | null;
  /** Is this a system created role or not? @default false */
  isSystem?: boolean;
  /**
   * ISO 8601 date-time format in UTC:
   * - Year-Month-Day
   * - 'T' separator
   * - Hour:Minute:Second
   * - Optional milliseconds (up to 3 digits)
   * - 'Z' indicating UTC timezone
   */
  createdAt: Date;
  /**
   * ISO 8601 date-time format in UTC:
   * - Year-Month-Day
   * - 'T' separator
   * - Hour:Minute:Second
   * - Optional milliseconds (up to 3 digits)
   * - 'Z' indicating UTC timezone
   */
  updatedAt: Date;
  permissions: Permission[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const roleSchema: Schema<Role> = s.object<Role>(
  {
    id: s.string(),
    name: s.string(),
    description: s.nullable(s.string()),
    isSystem: s.defaulted(s.boolean(), false),
    createdAt: s.dateTime(),
    updatedAt: s.dateTime(),
    permissions: s.array(s.lazy(() => permissionSchema)),
    _keysMap: {
      createdAt: "created_at",
      updatedAt: "updated_at",
    },
  },
  { additionalProperties: s.json() },
);
