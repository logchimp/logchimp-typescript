import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type UpdatePostRequestBody = {
  id?: string;
  title?: string;
  contentMarkdown?: string | null;
  slugId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updatePostRequestBodySchema: Schema<UpdatePostRequestBody> = s.object<UpdatePostRequestBody>(
  {
    id: s.optional(s.string()),
    title: s.optional(s.string()),
    contentMarkdown: s.optionalNullable(s.string()),
    slugId: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
