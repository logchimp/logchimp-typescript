import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";
import {
  internalServerErrorCodeSchema,
  type InternalServerErrorCode,
} from "../internal-server-error-code.js";
import { licenseGuardErrorCodeSchema, type LicenseGuardErrorCode } from "../license-guard-error-code.js";

export type BoardsResponseFilterPublicBoardsOneOf = InternalServerErrorCode | LicenseGuardErrorCode;

export const boardsResponseFilterPublicBoardsOneOfSchema: Schema<BoardsResponseFilterPublicBoardsOneOf> =
  s.of<BoardsResponseFilterPublicBoardsOneOf>(
    s.union([s.lazy(() => internalServerErrorCodeSchema), s.lazy(() => licenseGuardErrorCodeSchema)]),
  );
