<!-- Generated file — do not edit; regenerated with the SDK. -->

# Auth — operations

Accessor: `client.auth2` · Source: `src/resources/auth.ts` · 2 operations · Request and error types: namespace `Auth`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `logchimp`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### userSignin

- **Signature**: `userSignin(request: Auth.UserSigninRequest, options?: RequestOptions): ApiPromise<LoginResponseBody, Auth.UserSigninError>`
- **Wire**: `POST /auth/login`
- **Auth**: none — public; no credential is sent
- **Request body**: `application/json` — the `body` field
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `LoginResponseBody`
- **Error**: `LogchimpError` with `kind: "api"`, an instance of `Auth.UserSigninError` — **typed arms**, narrowed on `err.payload.kind`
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
- **Error**: `LogchimpError` with `kind: "api"`, an instance of `Auth.UserSignupError` — **typed arms**, narrowed on `err.payload.kind`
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

