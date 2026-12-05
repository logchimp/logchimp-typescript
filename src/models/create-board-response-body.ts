import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { boardPrivateSchema, type BoardPrivate } from "./board-private.js";

/** Create board response body */
export type CreateBoardResponseBody = {
  board: BoardPrivate;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createBoardResponseBodySchema: Schema<CreateBoardResponseBody> =
  s.object<CreateBoardResponseBody>(
    {
      board: boardPrivateSchema,
    },
    { additionalProperties: s.json() },
  );
