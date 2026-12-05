import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import * as s from "../core/validation/index.js";
import {
  internalServerErrorCodeSchema,
  type InternalServerErrorCode,
} from "../models/internal-server-error-code.js";
import {
  invalidAuthHeaderErrorCodeSchema,
  type InvalidAuthHeaderErrorCode,
} from "../models/invalid-auth-header-error-code.js";
import {
  sortTypeEnumFilterUsersSchema,
  type SortTypeEnumFilterUsers,
} from "../models/sort-type-enum-filter-users.js";
import {
  getUsersResponseBodyFilterUsersSchema,
  type GetUsersResponseBodyFilterUsers,
} from "../models/unions/get-users-response-body-filter-users.js";
import { usersResponseSchema, type UsersResponse } from "../models/unions/users-response.js";
import {
  userNotFoundErrorCodeSchema,
  type UserNotFoundErrorCode,
} from "../models/user-not-found-error-code.js";
import type { Servers } from "../servers.js";

/**
 * We will be using "customer" tag for operations related to users.
 */
export class Users {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * List all users
   *
   * @remarks
   * Get all the users
   *
   * @returns OK
   *
   * @throws {@link Users.FilterUsersError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link LogChimpError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  filterUsers(
    request: Users.FilterUsersRequest = {},
    options?: RequestOptions,
  ): ApiPromise<GetUsersResponseBodyFilterUsers, Users.FilterUsersError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/users"),
        auth: this.#auth.bearerAuth,
        pathParams: [],
        query: [
          { name: "first", value: request.first, schema: s.optional(s.string()) },
          { name: "after", value: request.after, schema: s.optional(s.string()) },
          { name: "page", value: request.page, schema: s.defaulted(s.string(), "1") },
          { name: "limit", value: request.limit, schema: s.defaulted(s.string(), "10") },
          {
            name: "created",
            value: request.created,
            schema: s.optional(s.lazy(() => sortTypeEnumFilterUsersSchema)),
          },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: getUsersResponseBodyFilterUsersSchema },
        errorFactory: Users.FilterUsersError,
      },
      options,
    );
  }
}

export namespace Users {
  export type FilterUsersRequest = {
    /** Number of items to return in a request */
    first?: string;
    /** Cursor for pagination */
    after?: string;
    /** @default "1" */
    page?: string;
    /** @default "10" */
    limit?: string;
    created?: SortTypeEnumFilterUsers;
  };

  export class FilterUsersError extends ApiError {
    declare readonly payload:
      | Declared<"invalidAuthHeaderErrorCode", InvalidAuthHeaderErrorCode>
      | Declared<"usersResponse", UsersResponse>
      | Declared<"usersResponse2", UsersResponse>
      | Declared<"userNotFoundErrorCode", UserNotFoundErrorCode>
      | Declared<"internalServerErrorCode", InternalServerErrorCode>
      | Undeclared;

    static readonly errors: ErrorDecoders<FilterUsersError> = [
      {
        on: 400,
        kind: "invalidAuthHeaderErrorCode",
        decode: { kind: "json", schema: invalidAuthHeaderErrorCodeSchema },
      },
      { on: 401, kind: "usersResponse", decode: { kind: "json", schema: usersResponseSchema } },
      { on: 403, kind: "usersResponse2", decode: { kind: "json", schema: usersResponseSchema } },
      {
        on: 404,
        kind: "userNotFoundErrorCode",
        decode: { kind: "json", schema: userNotFoundErrorCodeSchema },
      },
      {
        on: 500,
        kind: "internalServerErrorCode",
        decode: { kind: "json", schema: internalServerErrorCodeSchema },
      },
    ];
  }
}
