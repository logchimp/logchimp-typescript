import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";
import {
  getFilterPostResponseBodyBaseSchema,
  type GetFilterPostResponseBodyBase,
} from "../get-filter-post-response-body-base.js";
import {
  getFilterPostResponseBodySchema,
  type GetFilterPostResponseBody,
} from "../get-filter-post-response-body.js";

export type GetFilterPostResponseBodyFilterPosts = GetFilterPostResponseBody | GetFilterPostResponseBodyBase;

export const getFilterPostResponseBodyFilterPostsSchema: Schema<GetFilterPostResponseBodyFilterPosts> =
  s.of<GetFilterPostResponseBodyFilterPosts>(
    s.union([
      s.lazy(() => getFilterPostResponseBodySchema),
      s.lazy(() => getFilterPostResponseBodyBaseSchema),
    ]),
  );
