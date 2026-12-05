import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { apiStatusSchema, type ApiStatus } from "./api-status.js";
import { postSchema, type Post } from "./post.js";

export type GetFilterPostResponseBodyBase = {
  status: ApiStatus;
  posts: Post[];
  results: Post[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getFilterPostResponseBodyBaseSchema: Schema<GetFilterPostResponseBodyBase> =
  s.object<GetFilterPostResponseBodyBase>(
    {
      status: apiStatusSchema,
      posts: s.array(s.lazy(() => postSchema)),
      results: s.array(s.lazy(() => postSchema)),
    },
    { additionalProperties: s.json() },
  );
