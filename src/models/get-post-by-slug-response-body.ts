import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { dashboardPostSchema, type DashboardPost } from "./dashboard-post.js";

export type GetPostBySlugResponseBody = {
  post: DashboardPost;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getPostBySlugResponseBodySchema: Schema<GetPostBySlugResponseBody> =
  s.object<GetPostBySlugResponseBody>(
    {
      post: dashboardPostSchema,
    },
    { additionalProperties: s.json() },
  );
