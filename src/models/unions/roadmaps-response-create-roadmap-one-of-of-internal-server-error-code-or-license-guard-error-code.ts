import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";
import {
  internalServerErrorCodeSchema,
  type InternalServerErrorCode,
} from "../internal-server-error-code.js";
import { licenseGuardErrorCodeSchema, type LicenseGuardErrorCode } from "../license-guard-error-code.js";

export type RoadmapsResponseCreateRoadmapOneOfOfInternalServerErrorCodeOrLicenseGuardErrorCode =
  | InternalServerErrorCode
  | LicenseGuardErrorCode;

export const roadmapsResponseCreateRoadmapOneOfOfInternalServerErrorCodeOrLicenseGuardErrorCodeSchema: Schema<RoadmapsResponseCreateRoadmapOneOfOfInternalServerErrorCodeOrLicenseGuardErrorCode> =
  s.of<RoadmapsResponseCreateRoadmapOneOfOfInternalServerErrorCodeOrLicenseGuardErrorCode>(
    s.union([s.lazy(() => internalServerErrorCodeSchema), s.lazy(() => licenseGuardErrorCodeSchema)]),
  );
