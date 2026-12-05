import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import { noneAuth } from "../core/auth/schemes.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  authEmailVerifyResponseBodySchema,
  type AuthEmailVerifyResponseBody,
} from "../models/auth-email-verify-response-body.js";
import {
  createSiteSetupRequestBodyInternalSchema,
  type CreateSiteSetupRequestBody,
} from "../models/create-site-setup-request-body.js";
import {
  createSiteSetupResponseBodyInternalSchema,
  type CreateSiteSetupResponseBody,
} from "../models/create-site-setup-response-body.js";
import {
  emailVerifiedErrorCodeSchema,
  type EmailVerifiedErrorCode,
} from "../models/email-verified-error-code.js";
import {
  getSiteSetupResponseBodySchema,
  type GetSiteSetupResponseBody,
} from "../models/get-site-setup-response-body.js";
import {
  internalServerErrorCodeSchema,
  type InternalServerErrorCode,
} from "../models/internal-server-error-code.js";
import { loginRequestBodyInternalSchema, type LoginRequestBody } from "../models/login-request-body.js";
import { loginResponseBodyInternalSchema, type LoginResponseBody } from "../models/login-response-body.js";
import {
  mailConfigurationMissingErrorCodeSchema,
  type MailConfigurationMissingErrorCode,
} from "../models/mail-configuration-missing-error-code.js";
import {
  sendPasswordResetEmailRequestBodySchema,
  type SendPasswordResetEmailRequestBody,
} from "../models/send-password-reset-email-request-body.js";
import {
  sendPasswordResetEmailResponseBodySchema,
  type SendPasswordResetEmailResponseBody,
} from "../models/send-password-reset-email-response-body.js";
import {
  setNewPasswordRequestBodySchema,
  type SetNewPasswordRequestBody,
} from "../models/set-new-password-request-body.js";
import {
  setNewPasswordResponseBodySchema,
  type SetNewPasswordResponseBody,
} from "../models/set-new-password-response-body.js";
import { signupResponseBodyInternalSchema, type SignupResponseBody } from "../models/signup-response-body.js";
import {
  authEmailValidateResponseValidateEmailVerificationTokenSchema,
  type AuthEmailValidateResponseValidateEmailVerificationToken,
} from "../models/unions/auth-email-validate-response-validate-email-verification-token.js";
import {
  authEmailValidateResponseSchema,
  type AuthEmailValidateResponse,
} from "../models/unions/auth-email-validate-response.js";
import {
  authEmailVerifyResponseSendVerificationEmailOneOfSchema,
  type AuthEmailVerifyResponseSendVerificationEmailOneOf,
} from "../models/unions/auth-email-verify-response-send-verification-email-one-of.js";
import {
  authEmailVerifyResponseSendVerificationEmailSchema,
  type AuthEmailVerifyResponseSendVerificationEmail,
} from "../models/unions/auth-email-verify-response-send-verification-email.js";
import {
  authEmailVerifyResponseSchema,
  type AuthEmailVerifyResponse,
} from "../models/unions/auth-email-verify-response.js";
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
  authOidcCallbackResponseOidcCallbackSchema,
  type AuthOidcCallbackResponseOidcCallback,
} from "../models/unions/auth-oidc-callback-response-oidc-callback.js";
import {
  authOidcCallbackResponseSchema,
  type AuthOidcCallbackResponse,
} from "../models/unions/auth-oidc-callback-response.js";
import {
  authPasswordResetResponseSendPasswordResetEmailSchema,
  type AuthPasswordResetResponseSendPasswordResetEmail,
} from "../models/unions/auth-password-reset-response-send-password-reset-email.js";
import {
  authPasswordResetResponseSchema,
  type AuthPasswordResetResponse,
} from "../models/unions/auth-password-reset-response.js";
import {
  authPasswordSetResponseSetNewPasswordOneOfSchema,
  type AuthPasswordSetResponseSetNewPasswordOneOf,
} from "../models/unions/auth-password-set-response-set-new-password-one-of.js";
import {
  authPasswordSetResponseSetNewPasswordSchema,
  type AuthPasswordSetResponseSetNewPassword,
} from "../models/unions/auth-password-set-response-set-new-password.js";
import {
  authPasswordSetResponseSchema,
  type AuthPasswordSetResponse,
} from "../models/unions/auth-password-set-response.js";
import {
  authPasswordValidateTokenResponseSchema,
  type AuthPasswordValidateTokenResponse,
} from "../models/unions/auth-password-validate-token-response.js";
import {
  authSetupResponseSiteSetupOneOfSchema,
  type AuthSetupResponseSiteSetupOneOf,
} from "../models/unions/auth-setup-response-site-setup-one-of.js";
import {
  authSetupResponseSiteSetupSchema,
  type AuthSetupResponseSiteSetup,
} from "../models/unions/auth-setup-response-site-setup.js";
import { authSetupResponseSchema, type AuthSetupResponse } from "../models/unions/auth-setup-response.js";
import {
  authSignupResponseUserSignupOneOfSchema,
  type AuthSignupResponseUserSignupOneOf,
} from "../models/unions/auth-signup-response-user-signup-one-of.js";
import {
  authSignupResponseUserSignupSchema,
  type AuthSignupResponseUserSignup,
} from "../models/unions/auth-signup-response-user-signup.js";
import { authSignupResponseSchema, type AuthSignupResponse } from "../models/unions/auth-signup-response.js";
import {
  userNotFoundErrorCodeSchema,
  type UserNotFoundErrorCode,
} from "../models/user-not-found-error-code.js";
import {
  validateEmailVerificationTokenRequestBodySchema,
  type ValidateEmailVerificationTokenRequestBody,
} from "../models/validate-email-verification-token-request-body.js";
import {
  validateEmailVerificationTokenResponseBodySchema,
  type ValidateEmailVerificationTokenResponseBody,
} from "../models/validate-email-verification-token-response-body.js";
import {
  validatePasswordResetTokenRequestBodySchema,
  type ValidatePasswordResetTokenRequestBody,
} from "../models/validate-password-reset-token-request-body.js";
import {
  validatePasswordResetTokenResponseBodySchema,
  type ValidatePasswordResetTokenResponseBody,
} from "../models/validate-password-reset-token-response-body.js";
import type { Servers } from "../servers.js";

/**
 * Endpoints related to account authentication
 */
export class Auth {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Site setup
   *
   * @remarks
   * Get site setup information. Customers on the Pro plan or a higher plan can use the [domain
   * blacklist feature](https://docs.logchimp.app/guide/user). For plan details, see [LogChimp
   * pricing](https://logchimp.app/pricing). If license validation fails, LogChimp disables the
   * feature. **LogChimp Self-Managed**: Read the
   * [documentation](https://docs.logchimp.app/self-hosting/environment-variables#mail) to configure
   * domain blacklist.
   *
   * @returns OK
   *
   * @throws {@link Auth.GetSiteSetupError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link LogChimpError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getSiteSetup(options?: RequestOptions): ApiPromise<GetSiteSetupResponseBody, Auth.GetSiteSetupError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/auth/setup"),
        auth: noneAuth,
        pathParams: [],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: getSiteSetupResponseBodySchema },
        errorFactory: Auth.GetSiteSetupError,
      },
      options,
    );
  }

  /**
   * OIDC callback
   *
   * @remarks
   * Callback endpoint for OIDC provider after login.
   *
   * @throws {@link Auth.OidcCallbackError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link LogChimpError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  oidcCallback(options?: RequestOptions): ApiPromise<undefined, Auth.OidcCallbackError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/auth/oidc/callback"),
        auth: this.#auth.bearerAuth,
        pathParams: [],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Auth.OidcCallbackError,
      },
      options,
    );
  }

  /**
   * OIDC login
   *
   * @remarks
   * Redirect to OIDC provider for login.
   *
   * @throws {@link Auth.OidcLoginError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link LogChimpError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  oidcLogin(options?: RequestOptions): ApiPromise<undefined, Auth.OidcLoginError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/auth/oidc/login"),
        auth: this.#auth.bearerAuth,
        pathParams: [],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Auth.OidcLoginError,
      },
      options,
    );
  }

  /**
   * Send password reset email
   *
   * @remarks
   * Send a password reset email to the user email address.
   *
   * Customers on the Pro plan or a higher plan can use the [domain blacklist
   * feature](https://docs.logchimp.app/guide/user). For plan details, see [LogChimp
   * pricing](https://logchimp.app/pricing). If license validation fails, LogChimp disables the
   * feature.
   *
   * **LogChimp Self-Managed**:
   * - Read the [documentation](https://docs.logchimp.app/self-hosting/environment-variables#mail)
   *   to configure domain blacklist.
   * - The email is only sent if you've configured [SMTP mail
   *   server](https://docs.logchimp.app/self-hosting/environment-variables#mail) at the time of
   *   deploying LogChimp.
   *
   * @returns OK
   *
   * @throws {@link Auth.SendPasswordResetEmailError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link LogChimpError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  sendPasswordResetEmail(
    request: Auth.SendPasswordResetEmailRequest = {},
    options?: RequestOptions,
  ): ApiPromise<SendPasswordResetEmailResponseBody, Auth.SendPasswordResetEmailError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/auth/password/reset"),
        auth: this.#auth.bearerAuth,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => sendPasswordResetEmailRequestBodySchema)),
        },
      },
      {
        success: { kind: "json", schema: sendPasswordResetEmailResponseBodySchema },
        errorFactory: Auth.SendPasswordResetEmailError,
      },
      options,
    );
  }

  /**
   * Send verification email
   *
   * @remarks
   * Send a verification email to the user email address.
   *
   * Customers on the Pro plan or a higher plan can use the [domain blacklist
   * feature](https://docs.logchimp.app/guide/user). For plan details, see [LogChimp
   * pricing](https://logchimp.app/pricing). If license validation fails, LogChimp disables the
   * feature.
   *
   * **LogChimp Self-Managed**:
   * - Read the [documentation](https://docs.logchimp.app/self-hosting/environment-variables#mail)
   *   to configure domain blacklist.
   * - The email is only sent if have configured [SMTP mail
   *   server](https://docs.logchimp.app/self-hosting/environment-variables#mail) are configured at
   *   the time of deploying LogChimp.
   *
   * @returns OK
   *
   * @throws {@link Auth.SendVerificationEmailError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link LogChimpError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  sendVerificationEmail(
    options?: RequestOptions,
  ): ApiPromise<AuthEmailVerifyResponseBody, Auth.SendVerificationEmailError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/auth/email/verify"),
        auth: this.#auth.bearerAuth,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: authEmailVerifyResponseBodySchema },
        errorFactory: Auth.SendVerificationEmailError,
      },
      options,
    );
  }

  /**
   * Set new password
   *
   * @remarks
   * Set a new password for the user account using the password reset token. Customers on the Pro
   * plan or a higher plan can use the [domain blacklist
   * feature](https://docs.logchimp.app/guide/user). For plan details, see [LogChimp
   * pricing](https://logchimp.app/pricing). If license validation fails, LogChimp disables the
   * feature. **LogChimp Self-Managed**: Read the
   * [documentation](https://docs.logchimp.app/self-hosting/environment-variables#mail) to configure
   * domain blacklist.
   *
   * @returns OK
   *
   * @throws {@link Auth.SetNewPasswordError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link LogChimpError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  setNewPassword(
    request: Auth.SetNewPasswordRequest = {},
    options?: RequestOptions,
  ): ApiPromise<SetNewPasswordResponseBody, Auth.SetNewPasswordError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/auth/password/set"),
        auth: this.#auth.bearerAuth,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => setNewPasswordRequestBodySchema)),
        },
      },
      {
        success: { kind: "json", schema: setNewPasswordResponseBodySchema },
        errorFactory: Auth.SetNewPasswordError,
      },
      options,
    );
  }

  /**
   * Site setup
   *
   * @remarks
   * Setup the site by creating the owner account.
   *
   * @returns OK
   *
   * @throws {@link Auth.SiteSetupError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link LogChimpError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  siteSetup(
    request: Auth.SiteSetupRequest,
    options?: RequestOptions,
  ): ApiPromise<CreateSiteSetupResponseBody, Auth.SiteSetupError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/auth/setup"),
        auth: noneAuth,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "json", value: request.body, schema: createSiteSetupRequestBodyInternalSchema },
      },
      {
        success: { kind: "json", schema: createSiteSetupResponseBodyInternalSchema },
        errorFactory: Auth.SiteSetupError,
      },
      options,
    );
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
   * @throws {@link LogChimpError} when no usable response was produced: a connection failure, a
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
   * @throws {@link LogChimpError} when no usable response was produced: a connection failure, a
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

  /**
   * Validate email verification token
   *
   * @remarks
   * Validate the email verification token sent to the user email address. Customers on the Pro plan
   * or a higher plan can use the [domain blacklist feature](https://docs.logchimp.app/guide/user).
   * For plan details, see [LogChimp pricing](https://logchimp.app/pricing). If license validation
   * fails, LogChimp disables the feature. **LogChimp Self-Managed**: Read the
   * [documentation](https://docs.logchimp.app/self-hosting/environment-variables#mail) to configure
   * domain blacklist.
   *
   * @returns OK
   *
   * @throws {@link Auth.ValidateEmailVerificationTokenError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link LogChimpError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  validateEmailVerificationToken(
    request: Auth.ValidateEmailVerificationTokenRequest = {},
    options?: RequestOptions,
  ): ApiPromise<ValidateEmailVerificationTokenResponseBody, Auth.ValidateEmailVerificationTokenError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/auth/email/validate"),
        auth: this.#auth.bearerAuth,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => validateEmailVerificationTokenRequestBodySchema)),
        },
      },
      {
        success: { kind: "json", schema: validateEmailVerificationTokenResponseBodySchema },
        errorFactory: Auth.ValidateEmailVerificationTokenError,
      },
      options,
    );
  }

  /**
   * Validate password reset token
   *
   * @remarks
   * Validate the password reset token sent to the user email address.
   *
   * @returns OK
   *
   * @throws {@link Auth.ValidatePasswordResetTokenError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link LogChimpError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  validatePasswordResetToken(
    request: Auth.ValidatePasswordResetTokenRequest = {},
    options?: RequestOptions,
  ): ApiPromise<ValidatePasswordResetTokenResponseBody, Auth.ValidatePasswordResetTokenError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/auth/password/validateToken"),
        auth: this.#auth.bearerAuth,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => validatePasswordResetTokenRequestBodySchema)),
        },
      },
      {
        success: { kind: "json", schema: validatePasswordResetTokenResponseBodySchema },
        errorFactory: Auth.ValidatePasswordResetTokenError,
      },
      options,
    );
  }
}

export namespace Auth {
  export class GetSiteSetupError extends ApiError {
    declare readonly payload: Declared<"internalServerErrorCode", InternalServerErrorCode> | Undeclared;

    static readonly errors: ErrorDecoders<GetSiteSetupError> = [
      {
        on: 500,
        kind: "internalServerErrorCode",
        decode: { kind: "json", schema: internalServerErrorCodeSchema },
      },
    ];
  }

  export class OidcCallbackError extends ApiError {
    declare readonly payload:
      | Declared<"error302", undefined>
      | Declared<"authOidcCallbackResponse", AuthOidcCallbackResponse>
      | Declared<"authOidcCallbackResponseOidcCallback", AuthOidcCallbackResponseOidcCallback>
      | Undeclared;

    static readonly errors: ErrorDecoders<OidcCallbackError> = [
      { on: 302, kind: "error302", decode: { kind: "empty" } },
      {
        on: 403,
        kind: "authOidcCallbackResponse",
        decode: { kind: "json", schema: authOidcCallbackResponseSchema },
      },
      {
        on: 500,
        kind: "authOidcCallbackResponseOidcCallback",
        decode: { kind: "json", schema: authOidcCallbackResponseOidcCallbackSchema },
      },
    ];
  }

  export class OidcLoginError extends ApiError {
    declare readonly payload:
      | Declared<"error302", undefined>
      | Declared<"internalServerErrorCode", InternalServerErrorCode>
      | Undeclared;

    static readonly errors: ErrorDecoders<OidcLoginError> = [
      { on: 302, kind: "error302", decode: { kind: "empty" } },
      {
        on: 500,
        kind: "internalServerErrorCode",
        decode: { kind: "json", schema: internalServerErrorCodeSchema },
      },
    ];
  }

  export type SendPasswordResetEmailRequest = {
    body?: SendPasswordResetEmailRequestBody;
  };

  export class SendPasswordResetEmailError extends ApiError {
    declare readonly payload:
      | Declared<"authPasswordResetResponse", AuthPasswordResetResponse>
      | Declared<
          "authPasswordResetResponseSendPasswordResetEmail",
          AuthPasswordResetResponseSendPasswordResetEmail
        >
      | Declared<"authPasswordResetResponse2", AuthPasswordResetResponse>
      | Declared<"mailConfigurationMissingErrorCode", MailConfigurationMissingErrorCode>
      | Undeclared;

    static readonly errors: ErrorDecoders<SendPasswordResetEmailError> = [
      {
        on: 400,
        kind: "authPasswordResetResponse",
        decode: { kind: "json", schema: authPasswordResetResponseSchema },
      },
      {
        on: 403,
        kind: "authPasswordResetResponseSendPasswordResetEmail",
        decode: { kind: "json", schema: authPasswordResetResponseSendPasswordResetEmailSchema },
      },
      {
        on: 500,
        kind: "authPasswordResetResponse2",
        decode: { kind: "json", schema: authPasswordResetResponseSchema },
      },
      {
        on: 501,
        kind: "mailConfigurationMissingErrorCode",
        decode: { kind: "json", schema: mailConfigurationMissingErrorCodeSchema },
      },
    ];
  }

  export class SendVerificationEmailError extends ApiError {
    declare readonly payload:
      | Declared<"authEmailVerifyResponse", AuthEmailVerifyResponse>
      | Declared<"authEmailVerifyResponse2", AuthEmailVerifyResponse>
      | Declared<"authEmailVerifyResponseSendVerificationEmail", AuthEmailVerifyResponseSendVerificationEmail>
      | Declared<"userNotFoundErrorCode", UserNotFoundErrorCode>
      | Declared<"emailVerifiedErrorCode", EmailVerifiedErrorCode>
      | Declared<
          "authEmailVerifyResponseSendVerificationEmailOneOf",
          AuthEmailVerifyResponseSendVerificationEmailOneOf
        >
      | Declared<"mailConfigurationMissingErrorCode", MailConfigurationMissingErrorCode>
      | Undeclared;

    static readonly errors: ErrorDecoders<SendVerificationEmailError> = [
      {
        on: 400,
        kind: "authEmailVerifyResponse",
        decode: { kind: "json", schema: authEmailVerifyResponseSchema },
      },
      {
        on: 401,
        kind: "authEmailVerifyResponse2",
        decode: { kind: "json", schema: authEmailVerifyResponseSchema },
      },
      {
        on: 403,
        kind: "authEmailVerifyResponseSendVerificationEmail",
        decode: { kind: "json", schema: authEmailVerifyResponseSendVerificationEmailSchema },
      },
      {
        on: 404,
        kind: "userNotFoundErrorCode",
        decode: { kind: "json", schema: userNotFoundErrorCodeSchema },
      },
      {
        on: 409,
        kind: "emailVerifiedErrorCode",
        decode: { kind: "json", schema: emailVerifiedErrorCodeSchema },
      },
      {
        on: 500,
        kind: "authEmailVerifyResponseSendVerificationEmailOneOf",
        decode: { kind: "json", schema: authEmailVerifyResponseSendVerificationEmailOneOfSchema },
      },
      {
        on: 501,
        kind: "mailConfigurationMissingErrorCode",
        decode: { kind: "json", schema: mailConfigurationMissingErrorCodeSchema },
      },
    ];
  }

  export type SetNewPasswordRequest = {
    body?: SetNewPasswordRequestBody;
  };

  export class SetNewPasswordError extends ApiError {
    declare readonly payload:
      | Declared<"authPasswordSetResponse", AuthPasswordSetResponse>
      | Declared<"authPasswordSetResponseSetNewPassword", AuthPasswordSetResponseSetNewPassword>
      | Declared<"userNotFoundErrorCode", UserNotFoundErrorCode>
      | Declared<"authPasswordSetResponseSetNewPasswordOneOf", AuthPasswordSetResponseSetNewPasswordOneOf>
      | Undeclared;

    static readonly errors: ErrorDecoders<SetNewPasswordError> = [
      {
        on: 400,
        kind: "authPasswordSetResponse",
        decode: { kind: "json", schema: authPasswordSetResponseSchema },
      },
      {
        on: 403,
        kind: "authPasswordSetResponseSetNewPassword",
        decode: { kind: "json", schema: authPasswordSetResponseSetNewPasswordSchema },
      },
      {
        on: 404,
        kind: "userNotFoundErrorCode",
        decode: { kind: "json", schema: userNotFoundErrorCodeSchema },
      },
      {
        on: 500,
        kind: "authPasswordSetResponseSetNewPasswordOneOf",
        decode: { kind: "json", schema: authPasswordSetResponseSetNewPasswordOneOfSchema },
      },
    ];
  }

  export type SiteSetupRequest = {
    /** Site setup request body */
    body: CreateSiteSetupRequestBody;
  };

  export class SiteSetupError extends ApiError {
    declare readonly payload:
      | Declared<"authSetupResponse", AuthSetupResponse>
      | Declared<"authSetupResponseSiteSetup", AuthSetupResponseSiteSetup>
      | Declared<"authSetupResponseSiteSetupOneOf", AuthSetupResponseSiteSetupOneOf>
      | Declared<"mailConfigurationMissingErrorCode", MailConfigurationMissingErrorCode>
      | Undeclared;

    static readonly errors: ErrorDecoders<SiteSetupError> = [
      { on: 400, kind: "authSetupResponse", decode: { kind: "json", schema: authSetupResponseSchema } },
      {
        on: 403,
        kind: "authSetupResponseSiteSetup",
        decode: { kind: "json", schema: authSetupResponseSiteSetupSchema },
      },
      {
        on: 500,
        kind: "authSetupResponseSiteSetupOneOf",
        decode: { kind: "json", schema: authSetupResponseSiteSetupOneOfSchema },
      },
      {
        on: 501,
        kind: "mailConfigurationMissingErrorCode",
        decode: { kind: "json", schema: mailConfigurationMissingErrorCodeSchema },
      },
    ];
  }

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

  export type ValidateEmailVerificationTokenRequest = {
    /** Validate email verification token request body */
    body?: ValidateEmailVerificationTokenRequestBody;
  };

  export class ValidateEmailVerificationTokenError extends ApiError {
    declare readonly payload:
      | Declared<"authEmailValidateResponse", AuthEmailValidateResponse>
      | Declared<
          "authEmailValidateResponseValidateEmailVerificationToken",
          AuthEmailValidateResponseValidateEmailVerificationToken
        >
      | Declared<"userNotFoundErrorCode", UserNotFoundErrorCode>
      | Declared<"emailVerifiedErrorCode", EmailVerifiedErrorCode>
      | Declared<"authEmailValidateResponse2", AuthEmailValidateResponse>
      | Undeclared;

    static readonly errors: ErrorDecoders<ValidateEmailVerificationTokenError> = [
      {
        on: 400,
        kind: "authEmailValidateResponse",
        decode: { kind: "json", schema: authEmailValidateResponseSchema },
      },
      {
        on: 403,
        kind: "authEmailValidateResponseValidateEmailVerificationToken",
        decode: { kind: "json", schema: authEmailValidateResponseValidateEmailVerificationTokenSchema },
      },
      {
        on: 404,
        kind: "userNotFoundErrorCode",
        decode: { kind: "json", schema: userNotFoundErrorCodeSchema },
      },
      {
        on: 409,
        kind: "emailVerifiedErrorCode",
        decode: { kind: "json", schema: emailVerifiedErrorCodeSchema },
      },
      {
        on: 500,
        kind: "authEmailValidateResponse2",
        decode: { kind: "json", schema: authEmailValidateResponseSchema },
      },
    ];
  }

  export type ValidatePasswordResetTokenRequest = {
    /** Validate password reset token request body */
    body?: ValidatePasswordResetTokenRequestBody;
  };

  export class ValidatePasswordResetTokenError extends ApiError {
    declare readonly payload:
      | Declared<"authPasswordValidateTokenResponse", AuthPasswordValidateTokenResponse>
      | Declared<"internalServerErrorCode", InternalServerErrorCode>
      | Undeclared;

    static readonly errors: ErrorDecoders<ValidatePasswordResetTokenError> = [
      {
        on: 400,
        kind: "authPasswordValidateTokenResponse",
        decode: { kind: "json", schema: authPasswordValidateTokenResponseSchema },
      },
      {
        on: 500,
        kind: "internalServerErrorCode",
        decode: { kind: "json", schema: internalServerErrorCodeSchema },
      },
    ];
  }
}
