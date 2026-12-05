import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { customerItemInfoSchema, type CustomerItemInfo } from "./customer-item-info.js";

export type GetCustomerByIdResponseBody = {
  customer: CustomerItemInfo;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getCustomerByIdResponseBodySchema: Schema<GetCustomerByIdResponseBody> =
  s.object<GetCustomerByIdResponseBody>(
    {
      customer: customerItemInfoSchema,
    },
    { additionalProperties: s.json() },
  );
