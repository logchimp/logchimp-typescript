import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { postWithSlugIdSchema, type PostWithSlugId } from "./post-with-slug-id.js";

export type UpdatePostResponseBody = {
  post: PostWithSlugId;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updatePostResponseBodySchema: Schema<UpdatePostResponseBody> = s.object<UpdatePostResponseBody>(
  {
    post: postWithSlugIdSchema,
  },
  { additionalProperties: s.json() },
);
