<!-- Generated file — do not edit; regenerated with the SDK. -->

# MeApi — operations

Accessor: `client.meApi` · Source: `src/resources/me-api.ts` · 5 operations · Request and error types: namespace `MeApi`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `log-chimp`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### getAuthUserInfo

- **Signature**: `getAuthUserInfo(options?: RequestOptions): ApiPromise<AuthMeResponseBody, MeApi.GetAuthUserInfoError>`
- **Wire**: `GET /auth/me`
- **Auth**: `bearerAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `AuthMeResponseBody`
- **Error**: `LogChimpError` with `kind: "api"`, an instance of `MeApi.GetAuthUserInfoError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"invalidAuthHeaderErrorCode"` [400] `InvalidAuthHeaderErrorCode` · `"authMeResponse"` [401] `AuthMeResponse` · `"authMeResponseGetAuthUserInfo"` [403] `AuthMeResponseGetAuthUserInfo` · `"userNotFoundErrorCode"` [404] `UserNotFoundErrorCode` · `"internalServerErrorCode"` [500] `InternalServerErrorCode` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

| Type | Schema value | Source |
| --- | --- | --- |
| `AuthMeResponseBody` | `authMeResponseBodySchema` | `src/models/auth-me-response-body.ts` |
| `InvalidAuthHeaderErrorCode` | `invalidAuthHeaderErrorCodeSchema` | `src/models/invalid-auth-header-error-code.ts` |
| `AuthMeResponse` | `authMeResponseSchema` | `src/models/unions/auth-me-response.ts` |
| `AuthMeResponseGetAuthUserInfo` | `authMeResponseGetAuthUserInfoSchema` | `src/models/unions/auth-me-response-get-auth-user-info.ts` |
| `UserNotFoundErrorCode` | `userNotFoundErrorCodeSchema` | `src/models/user-not-found-error-code.ts` |
| `InternalServerErrorCode` | `internalServerErrorCodeSchema` | `src/models/internal-server-error-code.ts` |

### getDashboardAccess

- **Signature**: `getDashboardAccess(options?: RequestOptions): ApiPromise<CheckUserDashboardAccessResponseBody, MeApi.GetDashboardAccessError>`
- **Wire**: `GET /users/dashboard`
- **Auth**: `bearerAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `CheckUserDashboardAccessResponseBody`
- **Error**: `LogChimpError` with `kind: "api"`, an instance of `MeApi.GetDashboardAccessError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"invalidAuthHeaderErrorCode"` [400] `InvalidAuthHeaderErrorCode` · `"usersDashboardResponse"` [401] `UsersDashboardResponse` · `"usersDashboardResponse2"` [403] `UsersDashboardResponse` · `"userNotFoundErrorCode"` [404] `UserNotFoundErrorCode` · `"internalServerErrorCode"` [500] `InternalServerErrorCode` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

| Type | Schema value | Source |
| --- | --- | --- |
| `CheckUserDashboardAccessResponseBody` | `checkUserDashboardAccessResponseBodySchema` | `src/models/check-user-dashboard-access-response-body.ts` |
| `InvalidAuthHeaderErrorCode` | `invalidAuthHeaderErrorCodeSchema` | `src/models/invalid-auth-header-error-code.ts` |
| `UsersDashboardResponse` | `usersDashboardResponseSchema` | `src/models/unions/users-dashboard-response.ts` |
| `UserNotFoundErrorCode` | `userNotFoundErrorCodeSchema` | `src/models/user-not-found-error-code.ts` |
| `InternalServerErrorCode` | `internalServerErrorCodeSchema` | `src/models/internal-server-error-code.ts` |

### getUserPermissions

- **Signature**: `getUserPermissions(options?: RequestOptions): ApiPromise<MePermissionsResponseBody, MeApi.GetUserPermissionsError>`
- **Wire**: `GET /users/permissions`
- **Auth**: `bearerAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `MePermissionsResponseBody`
- **Error**: `LogChimpError` with `kind: "api"`, an instance of `MeApi.GetUserPermissionsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"invalidAuthHeaderErrorCode"` [400] `InvalidAuthHeaderErrorCode` · `"usersPermissionsResponse"` [401] `UsersPermissionsResponse` · `"usersPermissionsResponseGetUserPermissions"` [403] `UsersPermissionsResponseGetUserPermissions` · `"userNotFoundErrorCode"` [404] `UserNotFoundErrorCode` · `"internalServerErrorCode"` [500] `InternalServerErrorCode` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

| Type | Schema value | Source |
| --- | --- | --- |
| `MePermissionsResponseBody` | `mePermissionsResponseBodySchema` | `src/models/me-permissions-response-body.ts` |
| `InvalidAuthHeaderErrorCode` | `invalidAuthHeaderErrorCodeSchema` | `src/models/invalid-auth-header-error-code.ts` |
| `UsersPermissionsResponse` | `usersPermissionsResponseSchema` | `src/models/unions/users-permissions-response.ts` |
| `UsersPermissionsResponseGetUserPermissions` | `usersPermissionsResponseGetUserPermissionsSchema` | `src/models/unions/users-permissions-response-get-user-permissions.ts` |
| `UserNotFoundErrorCode` | `userNotFoundErrorCodeSchema` | `src/models/user-not-found-error-code.ts` |
| `InternalServerErrorCode` | `internalServerErrorCodeSchema` | `src/models/internal-server-error-code.ts` |

### getUserProfile

- **Signature**: `getUserProfile(options?: RequestOptions): ApiPromise<GetUserProfileResponseBody, MeApi.GetUserProfileError>`
- **Wire**: `GET /users/profile`
- **Auth**: `bearerAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `GetUserProfileResponseBody`
- **Error**: `LogChimpError` with `kind: "api"`, an instance of `MeApi.GetUserProfileError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"invalidAuthHeaderErrorCode"` [400] `InvalidAuthHeaderErrorCode` · `"usersProfileResponse"` [401] `UsersProfileResponse` · `"usersProfileResponseGetUserProfile"` [403] `UsersProfileResponseGetUserProfile` · `"userNotFoundErrorCode"` [404] `UserNotFoundErrorCode` · `"internalServerErrorCode"` [500] `InternalServerErrorCode` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

| Type | Schema value | Source |
| --- | --- | --- |
| `GetUserProfileResponseBody` | `getUserProfileResponseBodySchema` | `src/models/get-user-profile-response-body.ts` |
| `InvalidAuthHeaderErrorCode` | `invalidAuthHeaderErrorCodeSchema` | `src/models/invalid-auth-header-error-code.ts` |
| `UsersProfileResponse` | `usersProfileResponseSchema` | `src/models/unions/users-profile-response.ts` |
| `UsersProfileResponseGetUserProfile` | `usersProfileResponseGetUserProfileSchema` | `src/models/unions/users-profile-response-get-user-profile.ts` |
| `UserNotFoundErrorCode` | `userNotFoundErrorCodeSchema` | `src/models/user-not-found-error-code.ts` |
| `InternalServerErrorCode` | `internalServerErrorCodeSchema` | `src/models/internal-server-error-code.ts` |

### updateUserProfile

- **Signature**: `updateUserProfile(request?: MeApi.UpdateUserProfileRequest, options?: RequestOptions): ApiPromise<UpdateUserProfileResponseBody, MeApi.UpdateUserProfileError>`
- **Wire**: `PATCH /users/profile`
- **Auth**: `bearerAuth`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `UpdateUserProfileResponseBody`
- **Error**: `LogChimpError` with `kind: "api"`, an instance of `MeApi.UpdateUserProfileError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"usersProfileResponseGetUserProfile"` [400] `UsersProfileResponseGetUserProfile` · `"usersProfileResponse"` [401] `UsersProfileResponse` · `"usersProfileResponseGetUserProfile2"` [403] `UsersProfileResponseGetUserProfile` · `"userNotFoundErrorCode"` [404] `UserNotFoundErrorCode` · `"internalServerErrorCode"` [500] `InternalServerErrorCode` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `MeApi.UpdateUserProfileRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `UpdateUserProfileRequestBody` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `UpdateUserProfileRequestBody` | `updateUserProfileRequestBodySchema` | `src/models/update-user-profile-request-body.ts` |
| `UpdateUserProfileResponseBody` | `updateUserProfileResponseBodySchema` | `src/models/update-user-profile-response-body.ts` |
| `UsersProfileResponseGetUserProfile` | `usersProfileResponseGetUserProfileSchema` | `src/models/unions/users-profile-response-get-user-profile.ts` |
| `UsersProfileResponse` | `usersProfileResponseSchema` | `src/models/unions/users-profile-response.ts` |
| `UserNotFoundErrorCode` | `userNotFoundErrorCodeSchema` | `src/models/user-not-found-error-code.ts` |
| `InternalServerErrorCode` | `internalServerErrorCodeSchema` | `src/models/internal-server-error-code.ts` |

