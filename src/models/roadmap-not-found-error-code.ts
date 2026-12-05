import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type RoadmapNotFoundErrorCode = {
  message: string;
  code: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const roadmapNotFoundErrorCodeSchema: Schema<RoadmapNotFoundErrorCode> =
  s.object<RoadmapNotFoundErrorCode>(
    {
      message: s.string(),
      code: s.string(),
    },
    { additionalProperties: s.json() },
  );
