import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";
import {
  postsGetResponseFilterPostsVariantFrsmrySchema,
  type PostsGetResponseFilterPostsVariantFrsmry,
} from "../posts-get-response-filter-posts-variant-frsmry.js";
import {
  postsGetResponseFilterPostsSchema,
  type PostsGetResponseFilterPosts,
} from "../posts-get-response-filter-posts.js";
import { postsGetResponseSchema, type PostsGetResponse } from "../posts-get-response.js";

export type PostsGetResponseFilterPostsOneOf =
  | PostsGetResponse
  | PostsGetResponseFilterPosts
  | PostsGetResponseFilterPostsVariantFrsmry;

export const postsGetResponseFilterPostsOneOfSchema: Schema<PostsGetResponseFilterPostsOneOf> =
  s.of<PostsGetResponseFilterPostsOneOf>(
    s.union([
      s.lazy(() => postsGetResponseSchema),
      s.lazy(() => postsGetResponseFilterPostsSchema),
      s.lazy(() => postsGetResponseFilterPostsVariantFrsmrySchema),
    ]),
  );
