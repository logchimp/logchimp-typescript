import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import { noneAuth } from "../core/auth/schemes.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import { loginRequestBodyInternalSchema, type LoginRequestBody } from "../models/login-request-body.js";
import { loginResponseBodyInternalSchema, type LoginResponseBody } from "../models/login-response-body.js";
import { signupResponseBodyInternalSchema, type SignupResponseBody } from "../models/signup-response-body.js";
import {
  authLoginResponseUserSigninOneOfSchema,
  type AuthLoginResponseUserSigninOneOf,
} from "../models/unions/auth-login-response-user-signin-one-of.js";
import {
  authLoginResponseUserSigninSchema,
  type AuthLoginResponseUserSignin,
} from "../models/unions/auth-login-response-user-signin.js";
import { authLoginResponseSchema, type AuthLoginResponse } from "../models/unions/auth-login-response.js";
import {
  authSignupResponseUserSignupOneOfSchema,
  type AuthSignupResponseUserSignupOneOf,
} from "../models/unions/auth-signup-response-user-signup-one-of.js";
import {
  authSignupResponseUserSignupSchema,
  type AuthSignupResponseUserSignup,
} from "../models/unions/auth-signup-response-user-signup.js";
import { authSignupResponseSchema, type AuthSignupResponse } from "../models/unions/auth-signup-response.js";
import type { Servers } from "../servers.js";

/**
 * Endpoints related to account authentication
 */
export class Auth {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;

  constructor(rawClient: RawClient, servers: Servers) {
    this.#rawClient = rawClient;
    this.#servers = servers;
  }

  /**
   * Login
   *
   * @remarks
   * Login to account using email and password. Customers on the Pro plan or a higher plan can use
   * the [domain blacklist feature](https://docs.logchimp.app/guide/user). For plan details, see
   * [LogChimp pricing](https://logchimp.app/pricing). If license validation fails, LogChimp
   * disables the feature. **LogChimp Self-Managed**: Read the
   * [documentation](https://docs.logchimp.app/self-hosting/environment-variables#mail) to configure
   * domain blacklist.
   *
   * @returns OK
   *
   * @throws {@link Auth.UserSigninError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link LogchimpError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  userSignin(
    request: Auth.UserSigninRequest,
    options?: RequestOptions,
  ): ApiPromise<LoginResponseBody, Auth.UserSigninError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/auth/login"),
        auth: noneAuth,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "json", value: request.body, schema: loginRequestBodyInternalSchema },
      },
      {
        success: { kind: "json", schema: loginResponseBodyInternalSchema },
        errorFactory: Auth.UserSigninError,
      },
      options,
    );
  }

  /**
   * Sign up
   *
   * @remarks
   * Create a new user account. Customers on the Pro plan or a higher plan can use the [domain
   * blacklist feature](https://docs.logchimp.app/guide/user). For plan details, see [LogChimp
   * pricing](https://logchimp.app/pricing). If license validation fails, LogChimp disables the
   * feature. **LogChimp Self-Managed**: Read the
   * [documentation](https://docs.logchimp.app/self-hosting/environment-variables#mail) to configure
   * domain blacklist.
   *
   * @returns Created
   *
   * @throws {@link Auth.UserSignupError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link LogchimpError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  userSignup(
    request: Auth.UserSignupRequest,
    options?: RequestOptions,
  ): ApiPromise<SignupResponseBody, Auth.UserSignupError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/auth/signup"),
        auth: noneAuth,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "json", value: request.body, schema: loginRequestBodyInternalSchema },
      },
      {
        success: { kind: "json", schema: signupResponseBodyInternalSchema },
        errorFactory: Auth.UserSignupError,
      },
      options,
    );
  }
}

export namespace Auth {
  export type UserSigninRequest = {
    /** Login to account using email and password. */
    body: LoginRequestBody;
  };

  export class UserSigninError extends ApiError {
    declare readonly payload:
      | Declared<"authLoginResponse", AuthLoginResponse>
      | Declared<"authLoginResponseUserSignin", AuthLoginResponseUserSignin>
      | Declared<"authLoginResponseUserSigninOneOf", AuthLoginResponseUserSigninOneOf>
      | Undeclared;

    static readonly errors: ErrorDecoders<UserSigninError> = [
      { on: 400, kind: "authLoginResponse", decode: { kind: "json", schema: authLoginResponseSchema } },
      {
        on: 403,
        kind: "authLoginResponseUserSignin",
        decode: { kind: "json", schema: authLoginResponseUserSigninSchema },
      },
      {
        on: 500,
        kind: "authLoginResponseUserSigninOneOf",
        decode: { kind: "json", schema: authLoginResponseUserSigninOneOfSchema },
      },
    ];
  }

  export type UserSignupRequest = {
    /** Create account using email and password. */
    body: LoginRequestBody;
  };

  export class UserSignupError extends ApiError {
    declare readonly payload:
      | Declared<"authSignupResponse", AuthSignupResponse>
      | Declared<"authSignupResponseUserSignup", AuthSignupResponseUserSignup>
      | Declared<"authSignupResponseUserSignupOneOf", AuthSignupResponseUserSignupOneOf>
      | Undeclared;

    static readonly errors: ErrorDecoders<UserSignupError> = [
      { on: 400, kind: "authSignupResponse", decode: { kind: "json", schema: authSignupResponseSchema } },
      {
        on: 403,
        kind: "authSignupResponseUserSignup",
        decode: { kind: "json", schema: authSignupResponseUserSignupSchema },
      },
      {
        on: 500,
        kind: "authSignupResponseUserSignupOneOf",
        decode: { kind: "json", schema: authSignupResponseUserSignupOneOfSchema },
      },
    ];
  }
}
