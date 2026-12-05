import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";
import {
  boardUrlMissingErrorCodeSchema,
  type BoardUrlMissingErrorCode,
} from "../board-url-missing-error-code.js";
import {
  invalidAuthHeaderErrorCodeSchema,
  type InvalidAuthHeaderErrorCode,
} from "../invalid-auth-header-error-code.js";

export type BoardsCheckNameResponse = BoardUrlMissingErrorCode | InvalidAuthHeaderErrorCode;

export const boardsCheckNameResponseSchema: Schema<BoardsCheckNameResponse> = s.of<BoardsCheckNameResponse>(
  s.union([s.lazy(() => boardUrlMissingErrorCodeSchema), s.lazy(() => invalidAuthHeaderErrorCodeSchema)]),
);
