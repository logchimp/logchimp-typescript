import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  authMeResponseBodyInternalSchema,
  type AuthMeResponseBody,
} from "../models/auth-me-response-body.js";
import {
  getUserProfileResponseBodyInternalSchema,
  type GetUserProfileResponseBody,
} from "../models/get-user-profile-response-body.js";
import {
  internalServerErrorCodeSchema,
  type InternalServerErrorCode,
} from "../models/internal-server-error-code.js";
import {
  invalidAuthHeaderErrorCodeSchema,
  type InvalidAuthHeaderErrorCode,
} from "../models/invalid-auth-header-error-code.js";
import {
  authMeResponseGetAuthUserInfoSchema,
  type AuthMeResponseGetAuthUserInfo,
} from "../models/unions/auth-me-response-get-auth-user-info.js";
import { authMeResponseSchema, type AuthMeResponse } from "../models/unions/auth-me-response.js";
import {
  usersProfileResponseGetUserProfileSchema,
  type UsersProfileResponseGetUserProfile,
} from "../models/unions/users-profile-response-get-user-profile.js";
import {
  usersProfileResponseSchema,
  type UsersProfileResponse,
} from "../models/unions/users-profile-response.js";
import {
  updateUserProfileRequestBodySchema,
  type UpdateUserProfileRequestBody,
} from "../models/update-user-profile-request-body.js";
import {
  updateUserProfileResponseBodyInternalSchema,
  type UpdateUserProfileResponseBody,
} from "../models/update-user-profile-response-body.js";
import {
  userNotFoundErrorCodeSchema,
  type UserNotFoundErrorCode,
} from "../models/user-not-found-error-code.js";
import type { Servers } from "../servers.js";

/**
 * Endpoints related to authenticated user account information
 */
export class MeApi {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Authenticated user account information
   *
   * @remarks
   * Get authenticated user account information.
   *
   * @returns OK
   *
   * @throws {@link MeApi.GetAuthUserInfoError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link LogchimpError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getAuthUserInfo(options?: RequestOptions): ApiPromise<AuthMeResponseBody, MeApi.GetAuthUserInfoError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/auth/me"),
        auth: this.#auth.bearerAuth,
        pathParams: [],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: authMeResponseBodyInternalSchema },
        errorFactory: MeApi.GetAuthUserInfoError,
      },
      options,
    );
  }

  /**
   * Get authenticated user profile
   *
   * @remarks
   * Get authenticated user profile
   *
   * @returns OK
   *
   * @throws {@link MeApi.GetUserProfileError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link LogchimpError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getUserProfile(
    options?: RequestOptions,
  ): ApiPromise<GetUserProfileResponseBody, MeApi.GetUserProfileError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/users/profile"),
        auth: this.#auth.bearerAuth,
        pathParams: [],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: getUserProfileResponseBodyInternalSchema },
        errorFactory: MeApi.GetUserProfileError,
      },
      options,
    );
  }

  /**
   * Update authenticated user profile
   *
   * @remarks
   * Update authenticated user profile
   *
   * @returns OK
   *
   * @throws {@link MeApi.UpdateUserProfileError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link LogchimpError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  updateUserProfile(
    request: MeApi.UpdateUserProfileRequest = {},
    options?: RequestOptions,
  ): ApiPromise<UpdateUserProfileResponseBody, MeApi.UpdateUserProfileError> {
    return this.#rawClient.execute(
      {
        method: "PATCH",
        urlTemplate: this.#servers.default("/users/profile"),
        auth: this.#auth.bearerAuth,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => updateUserProfileRequestBodySchema)),
        },
      },
      {
        success: { kind: "json", schema: updateUserProfileResponseBodyInternalSchema },
        errorFactory: MeApi.UpdateUserProfileError,
      },
      options,
    );
  }
}

export namespace MeApi {
  export class GetAuthUserInfoError extends ApiError {
    declare readonly payload:
      | Declared<"invalidAuthHeaderErrorCode", InvalidAuthHeaderErrorCode>
      | Declared<"authMeResponse", AuthMeResponse>
      | Declared<"authMeResponseGetAuthUserInfo", AuthMeResponseGetAuthUserInfo>
      | Declared<"userNotFoundErrorCode", UserNotFoundErrorCode>
      | Declared<"internalServerErrorCode", InternalServerErrorCode>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetAuthUserInfoError> = [
      {
        on: 400,
        kind: "invalidAuthHeaderErrorCode",
        decode: { kind: "json", schema: invalidAuthHeaderErrorCodeSchema },
      },
      { on: 401, kind: "authMeResponse", decode: { kind: "json", schema: authMeResponseSchema } },
      {
        on: 403,
        kind: "authMeResponseGetAuthUserInfo",
        decode: { kind: "json", schema: authMeResponseGetAuthUserInfoSchema },
      },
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

  export class GetUserProfileError extends ApiError {
    declare readonly payload:
      | Declared<"invalidAuthHeaderErrorCode", InvalidAuthHeaderErrorCode>
      | Declared<"usersProfileResponse", UsersProfileResponse>
      | Declared<"usersProfileResponseGetUserProfile", UsersProfileResponseGetUserProfile>
      | Declared<"userNotFoundErrorCode", UserNotFoundErrorCode>
      | Declared<"internalServerErrorCode", InternalServerErrorCode>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetUserProfileError> = [
      {
        on: 400,
        kind: "invalidAuthHeaderErrorCode",
        decode: { kind: "json", schema: invalidAuthHeaderErrorCodeSchema },
      },
      { on: 401, kind: "usersProfileResponse", decode: { kind: "json", schema: usersProfileResponseSchema } },
      {
        on: 403,
        kind: "usersProfileResponseGetUserProfile",
        decode: { kind: "json", schema: usersProfileResponseGetUserProfileSchema },
      },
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

  export type UpdateUserProfileRequest = {
    body?: UpdateUserProfileRequestBody;
  };

  export class UpdateUserProfileError extends ApiError {
    declare readonly payload:
      | Declared<"usersProfileResponseGetUserProfile", UsersProfileResponseGetUserProfile>
      | Declared<"usersProfileResponse", UsersProfileResponse>
      | Declared<"usersProfileResponseGetUserProfile2", UsersProfileResponseGetUserProfile>
      | Declared<"userNotFoundErrorCode", UserNotFoundErrorCode>
      | Declared<"internalServerErrorCode", InternalServerErrorCode>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateUserProfileError> = [
      {
        on: 400,
        kind: "usersProfileResponseGetUserProfile",
        decode: { kind: "json", schema: usersProfileResponseGetUserProfileSchema },
      },
      { on: 401, kind: "usersProfileResponse", decode: { kind: "json", schema: usersProfileResponseSchema } },
      {
        on: 403,
        kind: "usersProfileResponseGetUserProfile2",
        decode: { kind: "json", schema: usersProfileResponseGetUserProfileSchema },
      },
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
