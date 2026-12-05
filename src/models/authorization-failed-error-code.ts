import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AuthorizationFailedErrorCode = {
  /** @default "Unable to determine the authenticated user" */
  message?: string;
  /** @default "AUTHORIZATION_FAILED" */
  code?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const authorizationFailedErrorCodeSchema: Schema<AuthorizationFailedErrorCode> =
  s.object<AuthorizationFailedErrorCode>(
    {
      message: s.defaulted(s.string(), "Unable to determine the authenticated user"),
      code: s.defaulted(s.string(), "AUTHORIZATION_FAILED"),
    },
    { additionalProperties: s.json() },
  );
