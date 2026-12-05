import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type GetFilterPostRequestBody = {
  /** Search query for filtering posts. */
  query?: string;
  /**
   * Posts will be searched from the list of provided board IDs. If a value is not provided, it
   * defaults to empty array and posts are searched from all the boards.
   */
  boardId?: string[];
  roadmapId?: string;
  /** Page number of the results to fetch. Default to page 1. */
  page?: number;
  /** "Number of posts to return in a single request. Default to 10 posts per page." */
  limit?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getFilterPostRequestBodySchema: Schema<GetFilterPostRequestBody> =
  s.object<GetFilterPostRequestBody>(
    {
      query: s.optional(s.string()),
      boardId: s.optional(s.array(s.string())),
      roadmapId: s.optional(s.string()),
      page: s.optional(s.float64()),
      limit: s.optional(s.float64()),
    },
    { additionalProperties: s.json() },
  );
