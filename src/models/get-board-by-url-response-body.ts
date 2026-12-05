import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { boardPrivateSchema, type BoardPrivate } from "./board-private.js";

export type GetBoardByUrlResponseBody = {
  board: BoardPrivate;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getBoardByUrlResponseBodySchema: Schema<GetBoardByUrlResponseBody> =
  s.object<GetBoardByUrlResponseBody>(
    {
      board: boardPrivateSchema,
    },
    { additionalProperties: s.json() },
  );
