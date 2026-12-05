import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CreateRoadmapRequestBody = {
  name?: string;
  display?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createRoadmapRequestBodySchema: Schema<CreateRoadmapRequestBody> =
  s.object<CreateRoadmapRequestBody>(
    {
      name: s.optional(s.string()),
      display: s.optional(s.boolean()),
    },
    { additionalProperties: s.json() },
  );
