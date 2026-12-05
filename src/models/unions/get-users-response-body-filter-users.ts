import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";
import {
  getUsersResponseBodyBaseSchema,
  type GetUsersResponseBodyBase,
} from "../get-users-response-body-base.js";
import { getUsersResponseBodySchema, type GetUsersResponseBody } from "../get-users-response-body.js";

export type GetUsersResponseBodyFilterUsers = GetUsersResponseBody | GetUsersResponseBodyBase;

export const getUsersResponseBodyFilterUsersSchema: Schema<GetUsersResponseBodyFilterUsers> =
  s.of<GetUsersResponseBodyFilterUsers>(
    s.union([s.lazy(() => getUsersResponseBodySchema), s.lazy(() => getUsersResponseBodyBaseSchema)]),
  );
