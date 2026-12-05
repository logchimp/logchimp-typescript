import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { verifySchema, type Verify } from "./verify.js";

export type AuthEmailVerifyResponseBody = {
  verify: Verify;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const authEmailVerifyResponseBodySchema: Schema<AuthEmailVerifyResponseBody> =
  s.object<AuthEmailVerifyResponseBody>(
    {
      verify: verifySchema,
    },
    { additionalProperties: s.json() },
  );
