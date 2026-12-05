import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type RoleItem = {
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
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const roleItemSchema: Schema<RoleItem> = s.object<RoleItem>(
  {
    id: s.string(),
    name: s.string(),
    description: s.nullable(s.string()),
    isSystem: s.defaulted(s.boolean(), false),
    createdAt: s.dateTime(),
    updatedAt: s.dateTime(),
    _keysMap: {
      createdAt: "created_at",
      updatedAt: "updated_at",
    },
  },
  { additionalProperties: s.json() },
);
