import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/** Delete post request body */
export type DeletePostByIdRequestBody = {
  id: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deletePostByIdRequestBodySchema: Schema<DeletePostByIdRequestBody> =
  s.object<DeletePostByIdRequestBody>(
    {
      id: s.string(),
    },
    { additionalProperties: s.json() },
  );
