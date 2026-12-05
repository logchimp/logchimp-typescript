import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/** Create board request body */
export type CreateBoardRequestBody = {
  name?: string;
  display?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createBoardRequestBodySchema: Schema<CreateBoardRequestBody> = s.object<CreateBoardRequestBody>(
  {
    name: s.optional(s.string()),
    display: s.optional(s.boolean()),
  },
  { additionalProperties: s.json() },
);
