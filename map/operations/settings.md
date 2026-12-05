<!-- Generated file — do not edit; regenerated with the SDK. -->

# Settings — operations

Accessor: `client.settings` · Source: `src/resources/settings.ts` · 5 operations · Request and error types: namespace `Settings`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `log-chimp`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### getLabsSettings

- **Signature**: `getLabsSettings(options?: RequestOptions): ApiPromise<GetSiteSettingsLabsResponseBody, Settings.GetLabsSettingsError>`
- **Wire**: `GET /settings/labs`
- **Auth**: none — public; no credential is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `GetSiteSettingsLabsResponseBody`
- **Error**: `LogChimpError` with `kind: "api"`, an instance of `Settings.GetLabsSettingsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"internalServerErrorCode"` [500] `InternalServerErrorCode` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

| Type | Schema value | Source |
| --- | --- | --- |
| `GetSiteSettingsLabsResponseBody` | `getSiteSettingsLabsResponseBodySchema` | `src/models/get-site-settings-labs-response-body.ts` |
| `InternalServerErrorCode` | `internalServerErrorCodeSchema` | `src/models/internal-server-error-code.ts` |

### getLicenseInfo

- **Signature**: `getLicenseInfo(options?: RequestOptions): ApiPromise<undefined, Settings.GetLicenseInfoError>`
- **Wire**: `GET /license`
- **Auth**: `bearerAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `LogChimpError` with `kind: "api"`, an instance of `Settings.GetLicenseInfoError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"licenseValidationFailedErrorCode"` [403] `LicenseValidationFailedErrorCode` · `"internalServerErrorCode"` [500] `InternalServerErrorCode` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

| Type | Schema value | Source |
| --- | --- | --- |
| `LicenseValidationFailedErrorCode` | `licenseValidationFailedErrorCodeSchema` | `src/models/license-validation-failed-error-code.ts` |
| `InternalServerErrorCode` | `internalServerErrorCodeSchema` | `src/models/internal-server-error-code.ts` |

### getSiteSettings

- **Signature**: `getSiteSettings(options?: RequestOptions): ApiPromise<GetSiteSettingsResponseBody, Settings.GetSiteSettingsError>`
- **Wire**: `GET /settings/site`
- **Auth**: `bearerAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `GetSiteSettingsResponseBody`
- **Error**: `LogChimpError` with `kind: "api"`, an instance of `Settings.GetSiteSettingsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"internalServerErrorCode"` [500] `InternalServerErrorCode` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

| Type | Schema value | Source |
| --- | --- | --- |
| `GetSiteSettingsResponseBody` | `getSiteSettingsResponseBodySchema` | `src/models/get-site-settings-response-body.ts` |
| `InternalServerErrorCode` | `internalServerErrorCodeSchema` | `src/models/internal-server-error-code.ts` |

### updateLabsSettings

- **Signature**: `updateLabsSettings(request?: Settings.UpdateLabsSettingsRequest, options?: RequestOptions): ApiPromise<UpdateSiteSettingsLabsResponseBody, Settings.UpdateLabsSettingsError>`
- **Wire**: `PATCH /settings/labs`
- **Auth**: `bearerAuth`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `UpdateSiteSettingsLabsResponseBody`
- **Error**: `LogChimpError` with `kind: "api"`, an instance of `Settings.UpdateLabsSettingsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"invalidAuthHeaderErrorCode"` [400] `InvalidAuthHeaderErrorCode` · `"settingsLabsResponse"` [401] `SettingsLabsResponse` · `"settingsLabsResponseUpdateLabsSettings"` [403] `SettingsLabsResponseUpdateLabsSettings` · `"userNotFoundErrorCode"` [404] `UserNotFoundErrorCode` · `"internalServerErrorCode"` [500] `InternalServerErrorCode` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Settings.UpdateLabsSettingsRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `UpdateSiteSettingsLabsRequestBody` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `UpdateSiteSettingsLabsRequestBody` | `updateSiteSettingsLabsRequestBodySchema` | `src/models/update-site-settings-labs-request-body.ts` |
| `UpdateSiteSettingsLabsResponseBody` | `updateSiteSettingsLabsResponseBodySchema` | `src/models/update-site-settings-labs-response-body.ts` |
| `InvalidAuthHeaderErrorCode` | `invalidAuthHeaderErrorCodeSchema` | `src/models/invalid-auth-header-error-code.ts` |
| `SettingsLabsResponse` | `settingsLabsResponseSchema` | `src/models/unions/settings-labs-response.ts` |
| `SettingsLabsResponseUpdateLabsSettings` | `settingsLabsResponseUpdateLabsSettingsSchema` | `src/models/unions/settings-labs-response-update-labs-settings.ts` |
| `UserNotFoundErrorCode` | `userNotFoundErrorCodeSchema` | `src/models/user-not-found-error-code.ts` |
| `InternalServerErrorCode` | `internalServerErrorCodeSchema` | `src/models/internal-server-error-code.ts` |

### updateSiteSettings

- **Signature**: `updateSiteSettings(request?: Settings.UpdateSiteSettingsRequest, options?: RequestOptions): ApiPromise<UpdateSiteSettingsResponseBody, Settings.UpdateSiteSettingsError>`
- **Wire**: `PATCH /settings/site`
- **Auth**: `bearerAuth`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `UpdateSiteSettingsResponseBody`
- **Error**: `LogChimpError` with `kind: "api"`, an instance of `Settings.UpdateSiteSettingsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"invalidAuthHeaderErrorCode"` [400] `InvalidAuthHeaderErrorCode` · `"settingsSiteResponse"` [401] `SettingsSiteResponse` · `"settingsSiteResponseUpdateSiteSettings"` [403] `SettingsSiteResponseUpdateSiteSettings` · `"userNotFoundErrorCode"` [404] `UserNotFoundErrorCode` · `"internalServerErrorCode"` [500] `InternalServerErrorCode` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Settings.UpdateSiteSettingsRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `UpdateSiteSettingsRequestBody` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `UpdateSiteSettingsRequestBody` | `updateSiteSettingsRequestBodySchema` | `src/models/update-site-settings-request-body.ts` |
| `UpdateSiteSettingsResponseBody` | `updateSiteSettingsResponseBodySchema` | `src/models/update-site-settings-response-body.ts` |
| `InvalidAuthHeaderErrorCode` | `invalidAuthHeaderErrorCodeSchema` | `src/models/invalid-auth-header-error-code.ts` |
| `SettingsSiteResponse` | `settingsSiteResponseSchema` | `src/models/unions/settings-site-response.ts` |
| `SettingsSiteResponseUpdateSiteSettings` | `settingsSiteResponseUpdateSiteSettingsSchema` | `src/models/unions/settings-site-response-update-site-settings.ts` |
| `UserNotFoundErrorCode` | `userNotFoundErrorCodeSchema` | `src/models/user-not-found-error-code.ts` |
| `InternalServerErrorCode` | `internalServerErrorCodeSchema` | `src/models/internal-server-error-code.ts` |

