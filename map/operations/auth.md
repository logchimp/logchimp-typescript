<!-- Generated file — do not edit; regenerated with the SDK. -->

# Auth — operations

Accessor: `client.auth2` · Source: `src/resources/auth.ts` · 11 operations · Request and error types: namespace `Auth`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `log-chimp`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### getSiteSetup

- **Signature**: `getSiteSetup(options?: RequestOptions): ApiPromise<GetSiteSetupResponseBody, Auth.GetSiteSetupError>`
- **Wire**: `GET /auth/setup`
- **Auth**: none — public; no credential is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `GetSiteSetupResponseBody`
- **Error**: `LogChimpError` with `kind: "api"`, an instance of `Auth.GetSiteSetupError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"internalServerErrorCode"` [500] `InternalServerErrorCode` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

| Type | Schema value | Source |
| --- | --- | --- |
| `GetSiteSetupResponseBody` | `getSiteSetupResponseBodySchema` | `src/models/get-site-setup-response-body.ts` |
| `InternalServerErrorCode` | `internalServerErrorCodeSchema` | `src/models/internal-server-error-code.ts` |

### oidcCallback

- **Signature**: `oidcCallback(options?: RequestOptions): ApiPromise<undefined, Auth.OidcCallbackError>`
- **Wire**: `GET /auth/oidc/callback`
- **Auth**: `bearerAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `LogChimpError` with `kind: "api"`, an instance of `Auth.OidcCallbackError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error302"` [302] no body · `"authOidcCallbackResponse"` [403] `AuthOidcCallbackResponse` · `"authOidcCallbackResponseOidcCallback"` [500] `AuthOidcCallbackResponseOidcCallback` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

| Type | Schema value | Source |
| --- | --- | --- |
| `AuthOidcCallbackResponse` | `authOidcCallbackResponseSchema` | `src/models/unions/auth-oidc-callback-response.ts` |
| `AuthOidcCallbackResponseOidcCallback` | `authOidcCallbackResponseOidcCallbackSchema` | `src/models/unions/auth-oidc-callback-response-oidc-callback.ts` |

### oidcLogin

- **Signature**: `oidcLogin(options?: RequestOptions): ApiPromise<undefined, Auth.OidcLoginError>`
- **Wire**: `GET /auth/oidc/login`
- **Auth**: `bearerAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `LogChimpError` with `kind: "api"`, an instance of `Auth.OidcLoginError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error302"` [302] no body · `"internalServerErrorCode"` [500] `InternalServerErrorCode` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

| Type | Schema value | Source |
| --- | --- | --- |
| `InternalServerErrorCode` | `internalServerErrorCodeSchema` | `src/models/internal-server-error-code.ts` |

### sendPasswordResetEmail

- **Signature**: `sendPasswordResetEmail(request?: Auth.SendPasswordResetEmailRequest, options?: RequestOptions): ApiPromise<SendPasswordResetEmailResponseBody, Auth.SendPasswordResetEmailError>`
- **Wire**: `POST /auth/password/reset`
- **Auth**: `bearerAuth`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `SendPasswordResetEmailResponseBody`
- **Error**: `LogChimpError` with `kind: "api"`, an instance of `Auth.SendPasswordResetEmailError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"authPasswordResetResponse"` [400] `AuthPasswordResetResponse` · `"authPasswordResetResponseSendPasswordResetEmail"` [403] `AuthPasswordResetResponseSendPasswordResetEmail` · `"authPasswordResetResponse2"` [500] `AuthPasswordResetResponse` · `"mailConfigurationMissingErrorCode"` [501] `MailConfigurationMissingErrorCode` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Auth.SendPasswordResetEmailRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `SendPasswordResetEmailRequestBody` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `SendPasswordResetEmailRequestBody` | `sendPasswordResetEmailRequestBodySchema` | `src/models/send-password-reset-email-request-body.ts` |
| `SendPasswordResetEmailResponseBody` | `sendPasswordResetEmailResponseBodySchema` | `src/models/send-password-reset-email-response-body.ts` |
| `AuthPasswordResetResponse` | `authPasswordResetResponseSchema` | `src/models/unions/auth-password-reset-response.ts` |
| `AuthPasswordResetResponseSendPasswordResetEmail` | `authPasswordResetResponseSendPasswordResetEmailSchema` | `src/models/unions/auth-password-reset-response-send-password-reset-email.ts` |
| `MailConfigurationMissingErrorCode` | `mailConfigurationMissingErrorCodeSchema` | `src/models/mail-configuration-missing-error-code.ts` |

### sendVerificationEmail

- **Signature**: `sendVerificationEmail(options?: RequestOptions): ApiPromise<AuthEmailVerifyResponseBody, Auth.SendVerificationEmailError>`
- **Wire**: `POST /auth/email/verify`
- **Auth**: `bearerAuth`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `AuthEmailVerifyResponseBody`
- **Error**: `LogChimpError` with `kind: "api"`, an instance of `Auth.SendVerificationEmailError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"authEmailVerifyResponse"` [400] `AuthEmailVerifyResponse` · `"authEmailVerifyResponse2"` [401] `AuthEmailVerifyResponse` · `"authEmailVerifyResponseSendVerificationEmail"` [403] `AuthEmailVerifyResponseSendVerificationEmail` · `"userNotFoundErrorCode"` [404] `UserNotFoundErrorCode` · `"emailVerifiedErrorCode"` [409] `EmailVerifiedErrorCode` · `"authEmailVerifyResponseSendVerificationEmailOneOf"` [500] `AuthEmailVerifyResponseSendVerificationEmailOneOf` · `"mailConfigurationMissingErrorCode"` [501] `MailConfigurationMissingErrorCode` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

| Type | Schema value | Source |
| --- | --- | --- |
| `AuthEmailVerifyResponseBody` | `authEmailVerifyResponseBodySchema` | `src/models/auth-email-verify-response-body.ts` |
| `AuthEmailVerifyResponse` | `authEmailVerifyResponseSchema` | `src/models/unions/auth-email-verify-response.ts` |
| `AuthEmailVerifyResponseSendVerificationEmail` | `authEmailVerifyResponseSendVerificationEmailSchema` | `src/models/unions/auth-email-verify-response-send-verification-email.ts` |
| `UserNotFoundErrorCode` | `userNotFoundErrorCodeSchema` | `src/models/user-not-found-error-code.ts` |
| `EmailVerifiedErrorCode` | `emailVerifiedErrorCodeSchema` | `src/models/email-verified-error-code.ts` |
| `AuthEmailVerifyResponseSendVerificationEmailOneOf` | `authEmailVerifyResponseSendVerificationEmailOneOfSchema` | `src/models/unions/auth-email-verify-response-send-verification-email-one-of.ts` |
| `MailConfigurationMissingErrorCode` | `mailConfigurationMissingErrorCodeSchema` | `src/models/mail-configuration-missing-error-code.ts` |

### setNewPassword

- **Signature**: `setNewPassword(request?: Auth.SetNewPasswordRequest, options?: RequestOptions): ApiPromise<SetNewPasswordResponseBody, Auth.SetNewPasswordError>`
- **Wire**: `POST /auth/password/set`
- **Auth**: `bearerAuth`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `SetNewPasswordResponseBody`
- **Error**: `LogChimpError` with `kind: "api"`, an instance of `Auth.SetNewPasswordError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"authPasswordSetResponse"` [400] `AuthPasswordSetResponse` · `"authPasswordSetResponseSetNewPassword"` [403] `AuthPasswordSetResponseSetNewPassword` · `"userNotFoundErrorCode"` [404] `UserNotFoundErrorCode` · `"authPasswordSetResponseSetNewPasswordOneOf"` [500] `AuthPasswordSetResponseSetNewPasswordOneOf` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Auth.SetNewPasswordRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `SetNewPasswordRequestBody` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `SetNewPasswordRequestBody` | `setNewPasswordRequestBodySchema` | `src/models/set-new-password-request-body.ts` |
| `SetNewPasswordResponseBody` | `setNewPasswordResponseBodySchema` | `src/models/set-new-password-response-body.ts` |
| `AuthPasswordSetResponse` | `authPasswordSetResponseSchema` | `src/models/unions/auth-password-set-response.ts` |
| `AuthPasswordSetResponseSetNewPassword` | `authPasswordSetResponseSetNewPasswordSchema` | `src/models/unions/auth-password-set-response-set-new-password.ts` |
| `UserNotFoundErrorCode` | `userNotFoundErrorCodeSchema` | `src/models/user-not-found-error-code.ts` |
| `AuthPasswordSetResponseSetNewPasswordOneOf` | `authPasswordSetResponseSetNewPasswordOneOfSchema` | `src/models/unions/auth-password-set-response-set-new-password-one-of.ts` |

### siteSetup

- **Signature**: `siteSetup(request: Auth.SiteSetupRequest, options?: RequestOptions): ApiPromise<CreateSiteSetupResponseBody, Auth.SiteSetupError>`
- **Wire**: `POST /auth/setup`
- **Auth**: none — public; no credential is sent
- **Request body**: `application/json` — the `body` field
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `CreateSiteSetupResponseBody`
- **Error**: `LogChimpError` with `kind: "api"`, an instance of `Auth.SiteSetupError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"authSetupResponse"` [400] `AuthSetupResponse` · `"authSetupResponseSiteSetup"` [403] `AuthSetupResponseSiteSetup` · `"authSetupResponseSiteSetupOneOf"` [500] `AuthSetupResponseSiteSetupOneOf` · `"mailConfigurationMissingErrorCode"` [501] `MailConfigurationMissingErrorCode` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Auth.SiteSetupRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `CreateSiteSetupRequestBody` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `CreateSiteSetupRequestBody` | `createSiteSetupRequestBodySchema` | `src/models/create-site-setup-request-body.ts` |
| `CreateSiteSetupResponseBody` | `createSiteSetupResponseBodySchema` | `src/models/create-site-setup-response-body.ts` |
| `AuthSetupResponse` | `authSetupResponseSchema` | `src/models/unions/auth-setup-response.ts` |
| `AuthSetupResponseSiteSetup` | `authSetupResponseSiteSetupSchema` | `src/models/unions/auth-setup-response-site-setup.ts` |
| `AuthSetupResponseSiteSetupOneOf` | `authSetupResponseSiteSetupOneOfSchema` | `src/models/unions/auth-setup-response-site-setup-one-of.ts` |
| `MailConfigurationMissingErrorCode` | `mailConfigurationMissingErrorCodeSchema` | `src/models/mail-configuration-missing-error-code.ts` |

### userSignin

- **Signature**: `userSignin(request: Auth.UserSigninRequest, options?: RequestOptions): ApiPromise<LoginResponseBody, Auth.UserSigninError>`
- **Wire**: `POST /auth/login`
- **Auth**: none — public; no credential is sent
- **Request body**: `application/json` — the `body` field
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `LoginResponseBody`
- **Error**: `LogChimpError` with `kind: "api"`, an instance of `Auth.UserSigninError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"authLoginResponse"` [400] `AuthLoginResponse` · `"authLoginResponseUserSignin"` [403] `AuthLoginResponseUserSignin` · `"authLoginResponseUserSigninOneOf"` [500] `AuthLoginResponseUserSigninOneOf` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Auth.UserSigninRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `LoginRequestBody` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `LoginRequestBody` | `loginRequestBodySchema` | `src/models/login-request-body.ts` |
| `LoginResponseBody` | `loginResponseBodySchema` | `src/models/login-response-body.ts` |
| `AuthLoginResponse` | `authLoginResponseSchema` | `src/models/unions/auth-login-response.ts` |
| `AuthLoginResponseUserSignin` | `authLoginResponseUserSigninSchema` | `src/models/unions/auth-login-response-user-signin.ts` |
| `AuthLoginResponseUserSigninOneOf` | `authLoginResponseUserSigninOneOfSchema` | `src/models/unions/auth-login-response-user-signin-one-of.ts` |

### userSignup

- **Signature**: `userSignup(request: Auth.UserSignupRequest, options?: RequestOptions): ApiPromise<SignupResponseBody, Auth.UserSignupError>`
- **Wire**: `POST /auth/signup`
- **Auth**: none — public; no credential is sent
- **Request body**: `application/json` — the `body` field
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `SignupResponseBody`
- **Error**: `LogChimpError` with `kind: "api"`, an instance of `Auth.UserSignupError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"authSignupResponse"` [400] `AuthSignupResponse` · `"authSignupResponseUserSignup"` [403] `AuthSignupResponseUserSignup` · `"authSignupResponseUserSignupOneOf"` [500] `AuthSignupResponseUserSignupOneOf` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Auth.UserSignupRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `LoginRequestBody` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `LoginRequestBody` | `loginRequestBodySchema` | `src/models/login-request-body.ts` |
| `SignupResponseBody` | `signupResponseBodySchema` | `src/models/signup-response-body.ts` |
| `AuthSignupResponse` | `authSignupResponseSchema` | `src/models/unions/auth-signup-response.ts` |
| `AuthSignupResponseUserSignup` | `authSignupResponseUserSignupSchema` | `src/models/unions/auth-signup-response-user-signup.ts` |
| `AuthSignupResponseUserSignupOneOf` | `authSignupResponseUserSignupOneOfSchema` | `src/models/unions/auth-signup-response-user-signup-one-of.ts` |

### validateEmailVerificationToken

- **Signature**: `validateEmailVerificationToken(request?: Auth.ValidateEmailVerificationTokenRequest, options?: RequestOptions): ApiPromise<ValidateEmailVerificationTokenResponseBody, Auth.ValidateEmailVerificationTokenError>`
- **Wire**: `POST /auth/email/validate`
- **Auth**: `bearerAuth`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ValidateEmailVerificationTokenResponseBody`
- **Error**: `LogChimpError` with `kind: "api"`, an instance of `Auth.ValidateEmailVerificationTokenError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"authEmailValidateResponse"` [400] `AuthEmailValidateResponse` · `"authEmailValidateResponseValidateEmailVerificationToken"` [403] `AuthEmailValidateResponseValidateEmailVerificationToken` · `"userNotFoundErrorCode"` [404] `UserNotFoundErrorCode` · `"emailVerifiedErrorCode"` [409] `EmailVerifiedErrorCode` · `"authEmailValidateResponse2"` [500] `AuthEmailValidateResponse` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Auth.ValidateEmailVerificationTokenRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `ValidateEmailVerificationTokenRequestBody` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ValidateEmailVerificationTokenRequestBody` | `validateEmailVerificationTokenRequestBodySchema` | `src/models/validate-email-verification-token-request-body.ts` |
| `ValidateEmailVerificationTokenResponseBody` | `validateEmailVerificationTokenResponseBodySchema` | `src/models/validate-email-verification-token-response-body.ts` |
| `AuthEmailValidateResponse` | `authEmailValidateResponseSchema` | `src/models/unions/auth-email-validate-response.ts` |
| `AuthEmailValidateResponseValidateEmailVerificationToken` | `authEmailValidateResponseValidateEmailVerificationTokenSchema` | `src/models/unions/auth-email-validate-response-validate-email-verification-token.ts` |
| `UserNotFoundErrorCode` | `userNotFoundErrorCodeSchema` | `src/models/user-not-found-error-code.ts` |
| `EmailVerifiedErrorCode` | `emailVerifiedErrorCodeSchema` | `src/models/email-verified-error-code.ts` |

### validatePasswordResetToken

- **Signature**: `validatePasswordResetToken(request?: Auth.ValidatePasswordResetTokenRequest, options?: RequestOptions): ApiPromise<ValidatePasswordResetTokenResponseBody, Auth.ValidatePasswordResetTokenError>`
- **Wire**: `POST /auth/password/validateToken`
- **Auth**: `bearerAuth`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ValidatePasswordResetTokenResponseBody`
- **Error**: `LogChimpError` with `kind: "api"`, an instance of `Auth.ValidatePasswordResetTokenError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"authPasswordValidateTokenResponse"` [400] `AuthPasswordValidateTokenResponse` · `"internalServerErrorCode"` [500] `InternalServerErrorCode` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Auth.ValidatePasswordResetTokenRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `ValidatePasswordResetTokenRequestBody` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ValidatePasswordResetTokenRequestBody` | `validatePasswordResetTokenRequestBodySchema` | `src/models/validate-password-reset-token-request-body.ts` |
| `ValidatePasswordResetTokenResponseBody` | `validatePasswordResetTokenResponseBodySchema` | `src/models/validate-password-reset-token-response-body.ts` |
| `AuthPasswordValidateTokenResponse` | `authPasswordValidateTokenResponseSchema` | `src/models/unions/auth-password-validate-token-response.ts` |
| `InternalServerErrorCode` | `internalServerErrorCodeSchema` | `src/models/internal-server-error-code.ts` |

