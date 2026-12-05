import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { permissionSchema, type Permission } from "./permission.js";

export type MePermissionsResponseBody = {
  permissions: Permission[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const mePermissionsResponseBodySchema: Schema<MePermissionsResponseBody> =
  s.object<MePermissionsResponseBody>(
    {
      permissions: s.array(s.lazy(() => permissionSchema)),
    },
    { additionalProperties: s.json() },
  );
