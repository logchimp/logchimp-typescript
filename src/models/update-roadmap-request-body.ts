import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/** Update roadmap request body */
export type UpdateRoadmapRequestBody = {
  id?: string;
  name?: string;
  url?: string;
  color?: string;
  display?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updateRoadmapRequestBodySchema: Schema<UpdateRoadmapRequestBody> =
  s.object<UpdateRoadmapRequestBody>(
    {
      id: s.optional(s.string()),
      name: s.optional(s.string()),
      url: s.optional(s.string()),
      color: s.optional(s.string()),
      display: s.optional(s.boolean()),
    },
    { additionalProperties: s.json() },
  );
