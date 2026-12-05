import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { roadmapPrivateSchema, type RoadmapPrivate } from "./roadmap-private.js";

export type SearchRoadmapResponseBody = {
  roadmaps: RoadmapPrivate[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const searchRoadmapResponseBodySchema: Schema<SearchRoadmapResponseBody> =
  s.object<SearchRoadmapResponseBody>(
    {
      roadmaps: s.array(s.lazy(() => roadmapPrivateSchema)),
    },
    { additionalProperties: s.json() },
  );
