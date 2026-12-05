import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/** Delete roadmap request body */
export type DeleteRoadmapRequestBody = {
  id?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deleteRoadmapRequestBodySchema: Schema<DeleteRoadmapRequestBody> =
  s.object<DeleteRoadmapRequestBody>(
    {
      id: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
