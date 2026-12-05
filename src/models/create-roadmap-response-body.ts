import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { roadmapPrivateSchema, type RoadmapPrivate } from "./roadmap-private.js";

export type CreateRoadmapResponseBody = {
  roadmap: RoadmapPrivate;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createRoadmapResponseBodySchema: Schema<CreateRoadmapResponseBody> =
  s.object<CreateRoadmapResponseBody>(
    {
      roadmap: roadmapPrivateSchema,
    },
    { additionalProperties: s.json() },
  );
