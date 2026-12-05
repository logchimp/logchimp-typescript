import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Roadmap = {
  notifyVoters?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const roadmapSchema: Schema<Roadmap> = s.object<Roadmap>(
  {
    notifyVoters: s.optional(s.boolean()),
  },
  { additionalProperties: s.json() },
);
