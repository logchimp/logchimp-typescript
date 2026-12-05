import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type SortRoadmapEntityItem = {
  id: string;
  index: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const sortRoadmapEntityItemSchema: Schema<SortRoadmapEntityItem> = s.object<SortRoadmapEntityItem>(
  {
    id: s.string(),
    index: s.int(),
  },
  { additionalProperties: s.json() },
);
