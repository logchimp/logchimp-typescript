import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { roadmapPrivateSchema, type RoadmapPrivate } from "./roadmap-private.js";

export type GetRoadmapByUrlResponseBody = {
  roadmap: RoadmapPrivate;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getRoadmapByUrlResponseBodySchema: Schema<GetRoadmapByUrlResponseBody> =
  s.object<GetRoadmapByUrlResponseBody>(
    {
      roadmap: roadmapPrivateSchema,
    },
    { additionalProperties: s.json() },
  );
