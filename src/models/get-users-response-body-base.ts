import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { apiStatusSchema, type ApiStatus } from "./api-status.js";
import { userItemSchema, type UserItem } from "./user-item.js";

export type GetUsersResponseBodyBase = {
  status: ApiStatus;
  results: UserItem[];
  users: UserItem[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getUsersResponseBodyBaseSchema: Schema<GetUsersResponseBodyBase> =
  s.object<GetUsersResponseBodyBase>(
    {
      status: apiStatusSchema,
      results: s.array(s.lazy(() => userItemSchema)),
      users: s.array(s.lazy(() => userItemSchema)),
    },
    { additionalProperties: s.json() },
  );
