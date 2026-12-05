import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { boardPrivateSchema, type BoardPrivate } from "./board-private.js";

export type SearchBoardResponseBody = {
  boards: BoardPrivate[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const searchBoardResponseBodySchema: Schema<SearchBoardResponseBody> =
  s.object<SearchBoardResponseBody>(
    {
      boards: s.array(s.lazy(() => boardPrivateSchema)),
    },
    { additionalProperties: s.json() },
  );
