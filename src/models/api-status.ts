import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { typeSchema, type Type } from "./type.js";

export type ApiStatus = {
  code: number;
  type: Type;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const apiStatusSchema: Schema<ApiStatus> = s.object<ApiStatus>(
  {
    code: s.int(),
    type: typeSchema,
  },
  { additionalProperties: s.json() },
);
