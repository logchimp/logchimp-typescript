import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  createRoleResponseBodySchema,
  type CreateRoleResponseBody,
} from "../models/create-role-response-body.js";
import {
  getFilterRolesResponseBodySchema,
  type GetFilterRolesResponseBody,
} from "../models/get-filter-roles-response-body.js";
import {
  getRoleByIdResponseBodySchema,
  type GetRoleByIdResponseBody,
} from "../models/get-role-by-id-response-body.js";
import {
  invalidAuthHeaderErrorCodeSchema,
  type InvalidAuthHeaderErrorCode,
} from "../models/invalid-auth-header-error-code.js";
import {
  assignRoleToUserResponseBodySchema,
  type AssignRoleToUserResponseBody,
} from "../models/unions/assign-role-to-user-response-body.js";
import {
  rolesResponseFilterRolesOneOfSchema,
  type RolesResponseFilterRolesOneOf,
} from "../models/unions/roles-response-filter-roles-one-of.js";
import {
  rolesResponseFilterRolesSchema,
  type RolesResponseFilterRoles,
} from "../models/unions/roles-response-filter-roles.js";
import { rolesResponseSchema, type RolesResponse } from "../models/unions/roles-response.js";
import {
  rolesUsersResponseAssignRoleToUserOneOfSchema,
  type RolesUsersResponseAssignRoleToUserOneOf,
} from "../models/unions/roles-users-response-assign-role-to-user-one-of.js";
import {
  rolesUsersResponseAssignRoleToUserSchema,
  type RolesUsersResponseAssignRoleToUser,
} from "../models/unions/roles-users-response-assign-role-to-user.js";
import { rolesUsersResponseSchema, type RolesUsersResponse } from "../models/unions/roles-users-response.js";
import {
  updateRoleRequestBodySchema,
  type UpdateRoleRequestBody,
} from "../models/update-role-request-body.js";
import {
  updateRoleResponseBodySchema,
  type UpdateRoleResponseBody,
} from "../models/update-role-response-body.js";
import {
  userNotFoundErrorCodeSchema,
  type UserNotFoundErrorCode,
} from "../models/user-not-found-error-code.js";
import type { Servers } from "../servers.js";

/**
 * Endpoints related to roles and permissions
 */
export class Roles {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Assign role to user
   *
   * @remarks
   * Assign role to user
   *
   * @returns OK
   *
   * @throws {@link Roles.AssignRoleToUserError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link LogChimpError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  assignRoleToUser(
    request: Roles.AssignRoleToUserRequest,
    options?: RequestOptions,
  ): ApiPromise<AssignRoleToUserResponseBody, Roles.AssignRoleToUserError> {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.default("/roles/{role_id}/users/{user_id}"),
        auth: this.#auth.bearerAuth,
        pathParams: [
          { name: "role_id", value: request.roleId, schema: s.string() },
          { name: "user_id", value: request.userId, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: assignRoleToUserResponseBodySchema },
        errorFactory: Roles.AssignRoleToUserError,
      },
      options,
    );
  }

  /**
   * Create role
   *
   * @remarks
   * Create a role
   *
   * @returns OK
   *
   * @throws {@link Roles.CreateRoleError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link LogChimpError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  createRole(options?: RequestOptions): ApiPromise<CreateRoleResponseBody, Roles.CreateRoleError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/roles"),
        auth: this.#auth.bearerAuth,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: createRoleResponseBodySchema },
        errorFactory: Roles.CreateRoleError,
      },
      options,
    );
  }

  /**
   * List all roles
   *
   * @remarks
   * Get all the roles
   *
   * @returns OK
   *
   * @throws {@link Roles.FilterRolesError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link LogChimpError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  filterRoles(
    request: Roles.FilterRolesRequest = {},
    options?: RequestOptions,
  ): ApiPromise<GetFilterRolesResponseBody, Roles.FilterRolesError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/roles"),
        auth: this.#auth.bearerAuth,
        pathParams: [],
        query: [
          { name: "first", value: request.first, schema: s.optional(s.string()) },
          { name: "after", value: request.after, schema: s.optional(s.string()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: getFilterRolesResponseBodySchema },
        errorFactory: Roles.FilterRolesError,
      },
      options,
    );
  }

  /**
   * Get role by ID
   *
   * @remarks
   * Get role by ID
   *
   * @returns OK
   *
   * @throws {@link Roles.GetRoleByIdError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link LogChimpError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getRoleById(
    request: Roles.GetRoleByIdRequest,
    options?: RequestOptions,
  ): ApiPromise<GetRoleByIdResponseBody, Roles.GetRoleByIdError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/roles/{role_id}"),
        auth: this.#auth.bearerAuth,
        pathParams: [{ name: "role_id", value: request.roleId, schema: s.string() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: getRoleByIdResponseBodySchema },
        errorFactory: Roles.GetRoleByIdError,
      },
      options,
    );
  }

  /**
   * Unassign role from user
   *
   * @remarks
   * Unassign role from user
   *
   * @returns No content
   *
   * @throws {@link Roles.UnassignRoleFromUserError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link LogChimpError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  unassignRoleFromUser(
    request: Roles.UnassignRoleFromUserRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, Roles.UnassignRoleFromUserError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default("/roles/{role_id}/users/{user_id}"),
        auth: this.#auth.bearerAuth,
        pathParams: [
          { name: "role_id", value: request.roleId, schema: s.string() },
          { name: "user_id", value: request.userId, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Roles.UnassignRoleFromUserError,
      },
      options,
    );
  }

  /**
   * Update role
   *
   * @remarks
   * Update a role
   *
   * @returns OK
   *
   * @throws {@link Roles.UpdateRoleError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link LogChimpError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  updateRole(
    request: Roles.UpdateRoleRequest = {},
    options?: RequestOptions,
  ): ApiPromise<UpdateRoleResponseBody, Roles.UpdateRoleError> {
    return this.#rawClient.execute(
      {
        method: "PATCH",
        urlTemplate: this.#servers.default("/roles"),
        auth: this.#auth.bearerAuth,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => updateRoleRequestBodySchema)),
        },
      },
      {
        success: { kind: "json", schema: updateRoleResponseBodySchema },
        errorFactory: Roles.UpdateRoleError,
      },
      options,
    );
  }
}

export namespace Roles {
  export type AssignRoleToUserRequest = {
    /** ID of the role */
    roleId: string;
    /** ID of the user */
    userId: string;
  };

  export class AssignRoleToUserError extends ApiError {
    declare readonly payload:
      | Declared<"rolesUsersResponse", RolesUsersResponse>
      | Declared<"rolesUsersResponseAssignRoleToUser", RolesUsersResponseAssignRoleToUser>
      | Declared<"rolesUsersResponseAssignRoleToUserOneOf", RolesUsersResponseAssignRoleToUserOneOf>
      | Declared<"rolesUsersResponse2", RolesUsersResponse>
      | Declared<"rolesUsersResponse3", RolesUsersResponse>
      | Undeclared;

    static readonly errors: ErrorDecoders<AssignRoleToUserError> = [
      { on: 400, kind: "rolesUsersResponse", decode: { kind: "json", schema: rolesUsersResponseSchema } },
      {
        on: 401,
        kind: "rolesUsersResponseAssignRoleToUser",
        decode: { kind: "json", schema: rolesUsersResponseAssignRoleToUserSchema },
      },
      {
        on: 403,
        kind: "rolesUsersResponseAssignRoleToUserOneOf",
        decode: { kind: "json", schema: rolesUsersResponseAssignRoleToUserOneOfSchema },
      },
      { on: 404, kind: "rolesUsersResponse2", decode: { kind: "json", schema: rolesUsersResponseSchema } },
      { on: 500, kind: "rolesUsersResponse3", decode: { kind: "json", schema: rolesUsersResponseSchema } },
    ];
  }

  export class CreateRoleError extends ApiError {
    declare readonly payload:
      | Declared<"invalidAuthHeaderErrorCode", InvalidAuthHeaderErrorCode>
      | Declared<"rolesResponse", RolesResponse>
      | Declared<"rolesResponseFilterRoles", RolesResponseFilterRoles>
      | Declared<"userNotFoundErrorCode", UserNotFoundErrorCode>
      | Declared<"rolesResponseFilterRolesOneOf", RolesResponseFilterRolesOneOf>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateRoleError> = [
      {
        on: 400,
        kind: "invalidAuthHeaderErrorCode",
        decode: { kind: "json", schema: invalidAuthHeaderErrorCodeSchema },
      },
      { on: 401, kind: "rolesResponse", decode: { kind: "json", schema: rolesResponseSchema } },
      {
        on: 403,
        kind: "rolesResponseFilterRoles",
        decode: { kind: "json", schema: rolesResponseFilterRolesSchema },
      },
      {
        on: 404,
        kind: "userNotFoundErrorCode",
        decode: { kind: "json", schema: userNotFoundErrorCodeSchema },
      },
      {
        on: 500,
        kind: "rolesResponseFilterRolesOneOf",
        decode: { kind: "json", schema: rolesResponseFilterRolesOneOfSchema },
      },
    ];
  }

  export type FilterRolesRequest = {
    /** Number of items to return in a request */
    first?: string;
    /** Cursor for pagination */
    after?: string;
  };

  export class FilterRolesError extends ApiError {
    declare readonly payload:
      | Declared<"invalidAuthHeaderErrorCode", InvalidAuthHeaderErrorCode>
      | Declared<"rolesResponse", RolesResponse>
      | Declared<"rolesResponseFilterRoles", RolesResponseFilterRoles>
      | Declared<"userNotFoundErrorCode", UserNotFoundErrorCode>
      | Declared<"rolesResponseFilterRolesOneOf", RolesResponseFilterRolesOneOf>
      | Undeclared;

    static readonly errors: ErrorDecoders<FilterRolesError> = [
      {
        on: 400,
        kind: "invalidAuthHeaderErrorCode",
        decode: { kind: "json", schema: invalidAuthHeaderErrorCodeSchema },
      },
      { on: 401, kind: "rolesResponse", decode: { kind: "json", schema: rolesResponseSchema } },
      {
        on: 403,
        kind: "rolesResponseFilterRoles",
        decode: { kind: "json", schema: rolesResponseFilterRolesSchema },
      },
      {
        on: 404,
        kind: "userNotFoundErrorCode",
        decode: { kind: "json", schema: userNotFoundErrorCodeSchema },
      },
      {
        on: 500,
        kind: "rolesResponseFilterRolesOneOf",
        decode: { kind: "json", schema: rolesResponseFilterRolesOneOfSchema },
      },
    ];
  }

  export type GetRoleByIdRequest = {
    /** ID of the role */
    roleId: string;
  };

  export class GetRoleByIdError extends ApiError {
    declare readonly payload:
      | Declared<"rolesResponseFilterRolesOneOf", RolesResponseFilterRolesOneOf>
      | Declared<"rolesResponse", RolesResponse>
      | Declared<"rolesResponseFilterRoles", RolesResponseFilterRoles>
      | Declared<"rolesResponseFilterRolesOneOf2", RolesResponseFilterRolesOneOf>
      | Declared<"rolesResponseFilterRolesOneOf3", RolesResponseFilterRolesOneOf>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetRoleByIdError> = [
      {
        on: 400,
        kind: "rolesResponseFilterRolesOneOf",
        decode: { kind: "json", schema: rolesResponseFilterRolesOneOfSchema },
      },
      { on: 401, kind: "rolesResponse", decode: { kind: "json", schema: rolesResponseSchema } },
      {
        on: 403,
        kind: "rolesResponseFilterRoles",
        decode: { kind: "json", schema: rolesResponseFilterRolesSchema },
      },
      {
        on: 404,
        kind: "rolesResponseFilterRolesOneOf2",
        decode: { kind: "json", schema: rolesResponseFilterRolesOneOfSchema },
      },
      {
        on: 500,
        kind: "rolesResponseFilterRolesOneOf3",
        decode: { kind: "json", schema: rolesResponseFilterRolesOneOfSchema },
      },
    ];
  }

  export type UnassignRoleFromUserRequest = {
    /** ID of the role */
    roleId: string;
    /** ID of the user */
    userId: string;
  };

  export class UnassignRoleFromUserError extends ApiError {
    declare readonly payload:
      | Declared<"rolesUsersResponse", RolesUsersResponse>
      | Declared<"rolesUsersResponseAssignRoleToUser", RolesUsersResponseAssignRoleToUser>
      | Declared<"rolesUsersResponseAssignRoleToUserOneOf", RolesUsersResponseAssignRoleToUserOneOf>
      | Declared<"rolesUsersResponse2", RolesUsersResponse>
      | Declared<"rolesUsersResponse3", RolesUsersResponse>
      | Undeclared;

    static readonly errors: ErrorDecoders<UnassignRoleFromUserError> = [
      { on: 400, kind: "rolesUsersResponse", decode: { kind: "json", schema: rolesUsersResponseSchema } },
      {
        on: 401,
        kind: "rolesUsersResponseAssignRoleToUser",
        decode: { kind: "json", schema: rolesUsersResponseAssignRoleToUserSchema },
      },
      {
        on: 403,
        kind: "rolesUsersResponseAssignRoleToUserOneOf",
        decode: { kind: "json", schema: rolesUsersResponseAssignRoleToUserOneOfSchema },
      },
      { on: 404, kind: "rolesUsersResponse2", decode: { kind: "json", schema: rolesUsersResponseSchema } },
      { on: 500, kind: "rolesUsersResponse3", decode: { kind: "json", schema: rolesUsersResponseSchema } },
    ];
  }

  export type UpdateRoleRequest = {
    body?: UpdateRoleRequestBody;
  };

  export class UpdateRoleError extends ApiError {
    declare readonly payload:
      | Declared<"rolesResponseFilterRolesOneOf", RolesResponseFilterRolesOneOf>
      | Declared<"rolesResponse", RolesResponse>
      | Declared<"rolesResponseFilterRoles", RolesResponseFilterRoles>
      | Declared<"rolesResponseFilterRolesOneOf2", RolesResponseFilterRolesOneOf>
      | Declared<"rolesResponseFilterRolesOneOf3", RolesResponseFilterRolesOneOf>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateRoleError> = [
      {
        on: 400,
        kind: "rolesResponseFilterRolesOneOf",
        decode: { kind: "json", schema: rolesResponseFilterRolesOneOfSchema },
      },
      { on: 401, kind: "rolesResponse", decode: { kind: "json", schema: rolesResponseSchema } },
      {
        on: 403,
        kind: "rolesResponseFilterRoles",
        decode: { kind: "json", schema: rolesResponseFilterRolesSchema },
      },
      {
        on: 404,
        kind: "rolesResponseFilterRolesOneOf2",
        decode: { kind: "json", schema: rolesResponseFilterRolesOneOfSchema },
      },
      {
        on: 500,
        kind: "rolesResponseFilterRolesOneOf3",
        decode: { kind: "json", schema: rolesResponseFilterRolesOneOfSchema },
      },
    ];
  }
}
