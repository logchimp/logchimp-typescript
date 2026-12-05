import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";
import {
  filterBoardResponseBodyBaseSchema,
  type FilterBoardResponseBodyBase,
} from "../filter-board-response-body-base.js";
import {
  filterBoardResponseBodySchema,
  type FilterBoardResponseBody,
} from "../filter-board-response-body.js";

export type FilterBoardResponseBodyFilterPublicBoards = FilterBoardResponseBody | FilterBoardResponseBodyBase;

export const filterBoardResponseBodyFilterPublicBoardsSchema: Schema<FilterBoardResponseBodyFilterPublicBoards> =
  s.of<FilterBoardResponseBodyFilterPublicBoards>(
    s.union([s.lazy(() => filterBoardResponseBodySchema), s.lazy(() => filterBoardResponseBodyBaseSchema)]),
  );
