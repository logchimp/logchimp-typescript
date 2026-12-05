import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { roadmapSchema, type Roadmap } from "./roadmap.js";

export type UpdatePostEeRequestBody = {
  id?: string;
  title?: string;
  contentMarkdown?: string | null;
  slugId?: string;
  boardId?: string | null;
  roadmapId?: string | null;
  roadmap?: Roadmap;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updatePostEeRequestBodySchema: Schema<UpdatePostEeRequestBody> =
  s.object<UpdatePostEeRequestBody>(
    {
      id: s.optional(s.string()),
      title: s.optional(s.string()),
      contentMarkdown: s.optionalNullable(s.string()),
      slugId: s.optional(s.string()),
      boardId: s.optionalNullable(s.string()),
      roadmapId: s.optionalNullable(s.string()),
      roadmap: s.optional(s.lazy(() => roadmapSchema)),
    },
    { additionalProperties: s.json() },
  );
