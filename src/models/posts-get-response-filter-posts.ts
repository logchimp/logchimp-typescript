import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/** Invalid body params */
export type PostsGetResponseFilterPosts = {
  code?: string;
  message?: string;
  errors?: unknown[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const postsGetResponseFilterPostsSchema: Schema<PostsGetResponseFilterPosts> =
  s.object<PostsGetResponseFilterPosts>(
    {
      code: s.optional(s.string()),
      message: s.optional(s.string()),
      errors: s.optional(s.array(s.unknown())),
    },
    { additionalProperties: s.json() },
  );
