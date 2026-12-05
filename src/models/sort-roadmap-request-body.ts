import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { sortRoadmapEntityItemSchema, type SortRoadmapEntityItem } from "./sort-roadmap-entity-item.js";

export type SortRoadmapRequestBody = {
  from: SortRoadmapEntityItem;
  to: SortRoadmapEntityItem;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const sortRoadmapRequestBodySchema: Schema<SortRoadmapRequestBody> = s.object<SortRoadmapRequestBody>(
  {
    from: sortRoadmapEntityItemSchema,
    to: sortRoadmapEntityItemSchema,
  },
  { additionalProperties: s.json() },
);
