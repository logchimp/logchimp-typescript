import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/** Delete board request body */
export type DeleteBoardRequestBody = {
  boardId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deleteBoardRequestBodySchema: Schema<DeleteBoardRequestBody> = s.object<DeleteBoardRequestBody>(
  {
    boardId: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
