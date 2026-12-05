import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/** All Of RoadmapItem, RoadmapPrivate. */
export type RoadmapPrivate = {
  id: string;
  name: string;
  url: string;
  color: string;
  index: number;
  display: boolean;
  /**
   * ISO 8601 date-time format in UTC:
   * - Year-Month-Day
   * - 'T' separator
   * - Hour:Minute:Second
   * - Optional milliseconds (up to 3 digits)
   * - 'Z' indicating UTC timezone
   */
  createdAt: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const roadmapPrivateSchema: Schema<RoadmapPrivate> = s.object<RoadmapPrivate>(
  {
    id: s.string(),
    name: s.string(),
    url: s.string(),
    color: s.string(),
    index: s.float64(),
    display: s.boolean(),
    createdAt: s.dateTime(),
    _keysMap: {
      createdAt: "created_at",
    },
  },
  { additionalProperties: s.json() },
);
