import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { postActivityItemSchema, type PostActivityItem } from "./post-activity-item.js";

export type GetPostActivityResponseBody = {
  activity: PostActivityItem[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getPostActivityResponseBodySchema: Schema<GetPostActivityResponseBody> =
  s.object<GetPostActivityResponseBody>(
    {
      activity: s.array(s.lazy(() => postActivityItemSchema)),
    },
    { additionalProperties: s.json() },
  );
