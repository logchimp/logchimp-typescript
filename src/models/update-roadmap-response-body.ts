import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { roadmapPrivateSchema, type RoadmapPrivate } from "./roadmap-private.js";

export type UpdateRoadmapResponseBody = {
  roadmap: RoadmapPrivate;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updateRoadmapResponseBodySchema: Schema<UpdateRoadmapResponseBody> =
  s.object<UpdateRoadmapResponseBody>(
    {
      roadmap: roadmapPrivateSchema,
    },
    { additionalProperties: s.json() },
  );
