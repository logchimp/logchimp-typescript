<!-- Generated file — do not edit; regenerated with the SDK. -->

# Roadmaps — operations

Accessor: `client.roadmaps` · Source: `src/resources/roadmaps.ts` · 7 operations · Request and error types: namespace `Roadmaps`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `log-chimp`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createRoadmap

- **Signature**: `createRoadmap(request?: Roadmaps.CreateRoadmapRequest, options?: RequestOptions): ApiPromise<CreateRoadmapResponseBody, Roadmaps.CreateRoadmapError>`
- **Wire**: `POST /roadmaps`
- **Auth**: `bearerAuth`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `CreateRoadmapResponseBody`
- **Error**: `LogChimpError` with `kind: "api"`, an instance of `Roadmaps.CreateRoadmapError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"invalidAuthHeaderErrorCode"` [400] `InvalidAuthHeaderErrorCode` · `"roadmapsResponseCreateRoadmap"` [401] `RoadmapsResponseCreateRoadmap` · `"roadmapsResponseCreateRoadmapOneOf"` [403] `RoadmapsResponseCreateRoadmapOneOf` · `"userNotFoundErrorCode"` [404] `UserNotFoundErrorCode` · `"roadmapsResponseCreateRoadmapOneOfOfInternalServerErrorCodeOrLicenseGuardErrorCode"` [500] `RoadmapsResponseCreateRoadmapOneOfOfInternalServerErrorCodeOrLicenseGuardErrorCode` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Roadmaps.CreateRoadmapRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `CreateRoadmapRequestBody` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `CreateRoadmapRequestBody` | `createRoadmapRequestBodySchema` | `src/models/create-roadmap-request-body.ts` |
| `CreateRoadmapResponseBody` | `createRoadmapResponseBodySchema` | `src/models/create-roadmap-response-body.ts` |
| `InvalidAuthHeaderErrorCode` | `invalidAuthHeaderErrorCodeSchema` | `src/models/invalid-auth-header-error-code.ts` |
| `RoadmapsResponseCreateRoadmap` | `roadmapsResponseCreateRoadmapSchema` | `src/models/unions/roadmaps-response-create-roadmap.ts` |
| `RoadmapsResponseCreateRoadmapOneOf` | `roadmapsResponseCreateRoadmapOneOfSchema` | `src/models/unions/roadmaps-response-create-roadmap-one-of.ts` |
| `UserNotFoundErrorCode` | `userNotFoundErrorCodeSchema` | `src/models/user-not-found-error-code.ts` |
| `RoadmapsResponseCreateRoadmapOneOfOfInternalServerErrorCodeOrLicenseGuardErrorCode` | `roadmapsResponseCreateRoadmapOneOfOfInternalServerErrorCodeOrLicenseGuardErrorCodeSchema` | `src/models/unions/roadmaps-response-create-roadmap-one-of-of-internal-server-error-code-or-license-guard-error-code.ts` |

### deleteRoadmap

- **Signature**: `deleteRoadmap(request?: Roadmaps.DeleteRoadmapRequest, options?: RequestOptions): ApiPromise<undefined, Roadmaps.DeleteRoadmapError>`
- **Wire**: `DELETE /roadmaps`
- **Auth**: `bearerAuth`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `LogChimpError` with `kind: "api"`, an instance of `Roadmaps.DeleteRoadmapError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"invalidAuthHeaderErrorCode"` [400] `InvalidAuthHeaderErrorCode` · `"roadmapsResponseCreateRoadmap"` [401] `RoadmapsResponseCreateRoadmap` · `"roadmapsResponseCreateRoadmapOneOf"` [403] `RoadmapsResponseCreateRoadmapOneOf` · `"userNotFoundErrorCode"` [404] `UserNotFoundErrorCode` · `"roadmapsResponseCreateRoadmapOneOfOfInternalServerErrorCodeOrLicenseGuardErrorCode"` [500] `RoadmapsResponseCreateRoadmapOneOfOfInternalServerErrorCodeOrLicenseGuardErrorCode` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Roadmaps.DeleteRoadmapRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `DeleteRoadmapRequestBody` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `DeleteRoadmapRequestBody` | `deleteRoadmapRequestBodySchema` | `src/models/delete-roadmap-request-body.ts` |
| `InvalidAuthHeaderErrorCode` | `invalidAuthHeaderErrorCodeSchema` | `src/models/invalid-auth-header-error-code.ts` |
| `RoadmapsResponseCreateRoadmap` | `roadmapsResponseCreateRoadmapSchema` | `src/models/unions/roadmaps-response-create-roadmap.ts` |
| `RoadmapsResponseCreateRoadmapOneOf` | `roadmapsResponseCreateRoadmapOneOfSchema` | `src/models/unions/roadmaps-response-create-roadmap-one-of.ts` |
| `UserNotFoundErrorCode` | `userNotFoundErrorCodeSchema` | `src/models/user-not-found-error-code.ts` |
| `RoadmapsResponseCreateRoadmapOneOfOfInternalServerErrorCodeOrLicenseGuardErrorCode` | `roadmapsResponseCreateRoadmapOneOfOfInternalServerErrorCodeOrLicenseGuardErrorCodeSchema` | `src/models/unions/roadmaps-response-create-roadmap-one-of-of-internal-server-error-code-or-license-guard-error-code.ts` |

### filterRoadmaps

- **Signature**: `filterRoadmaps(request?: Roadmaps.FilterRoadmapsRequest, options?: RequestOptions): ApiPromise<GetFilterRoadmapsResponseBody, Roadmaps.FilterRoadmapsError>`
- **Wire**: `GET /roadmaps`
- **Auth**: `bearerAuth` or anonymous — sent when it is configured, otherwise nothing
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `GetFilterRoadmapsResponseBody`
- **Error**: `LogChimpError` with `kind: "api"`, an instance of `Roadmaps.FilterRoadmapsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"roadmaps400ErrorFilterRoadmaps"` [400] `Roadmaps400ErrorFilterRoadmaps` · `"roadmapsResponse"` [403] `RoadmapsResponse` · `"internalServerErrorCode"` [500] `InternalServerErrorCode` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Roadmaps.FilterRoadmapsRequest` (3):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `first` | `query` | `string` | no |
| `after` | `query` | `string` | no |
| `visibility` | `query` | `FilterVisibilityEnum[]` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `FilterVisibilityEnum` | `filterVisibilityEnumSchema` | `src/models/filter-visibility-enum.ts` |
| `GetFilterRoadmapsResponseBody` | `getFilterRoadmapsResponseBodySchema` | `src/models/get-filter-roadmaps-response-body.ts` |
| `Roadmaps400ErrorFilterRoadmaps` | `roadmaps400ErrorFilterRoadmapsSchema` | `src/models/roadmaps400-error-filter-roadmaps.ts` |
| `RoadmapsResponse` | `roadmapsResponseSchema` | `src/models/unions/roadmaps-response.ts` |
| `InternalServerErrorCode` | `internalServerErrorCodeSchema` | `src/models/internal-server-error-code.ts` |

### getRoadmapByUrl

- **Signature**: `getRoadmapByUrl(request: Roadmaps.GetRoadmapByUrlRequest, options?: RequestOptions): ApiPromise<GetRoadmapByUrlResponseBody, Roadmaps.GetRoadmapByUrlError>`
- **Wire**: `GET /roadmaps/{url}`
- **Auth**: none — public; no credential is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `GetRoadmapByUrlResponseBody`
- **Error**: `LogChimpError` with `kind: "api"`, an instance of `Roadmaps.GetRoadmapByUrlError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"roadmapsResponse"` [403] `RoadmapsResponse` · `"roadmapsResponseCreateRoadmapOneOfOfInternalServerErrorCodeOrLicenseGuardErrorCode"` [404] `RoadmapsResponseCreateRoadmapOneOfOfInternalServerErrorCodeOrLicenseGuardErrorCode` · `"internalServerErrorCode"` [500] `InternalServerErrorCode` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Roadmaps.GetRoadmapByUrlRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `url` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `GetRoadmapByUrlResponseBody` | `getRoadmapByUrlResponseBodySchema` | `src/models/get-roadmap-by-url-response-body.ts` |
| `RoadmapsResponse` | `roadmapsResponseSchema` | `src/models/unions/roadmaps-response.ts` |
| `RoadmapsResponseCreateRoadmapOneOfOfInternalServerErrorCodeOrLicenseGuardErrorCode` | `roadmapsResponseCreateRoadmapOneOfOfInternalServerErrorCodeOrLicenseGuardErrorCodeSchema` | `src/models/unions/roadmaps-response-create-roadmap-one-of-of-internal-server-error-code-or-license-guard-error-code.ts` |
| `InternalServerErrorCode` | `internalServerErrorCodeSchema` | `src/models/internal-server-error-code.ts` |

### searchRoadmaps

- **Signature**: `searchRoadmaps(request: Roadmaps.SearchRoadmapsRequest, options?: RequestOptions): ApiPromise<SearchRoadmapResponseBody, Roadmaps.SearchRoadmapsError>`
- **Wire**: `GET /roadmaps/search/{name}`
- **Auth**: `bearerAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `SearchRoadmapResponseBody`
- **Error**: `LogChimpError` with `kind: "api"`, an instance of `Roadmaps.SearchRoadmapsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"notEnoughPermissionErrorCode"` [403] `NotEnoughPermissionErrorCode` · `"userNotFoundErrorCode"` [404] `UserNotFoundErrorCode` · `"internalServerErrorCode"` [500] `InternalServerErrorCode` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Roadmaps.SearchRoadmapsRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `name` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `SearchRoadmapResponseBody` | `searchRoadmapResponseBodySchema` | `src/models/search-roadmap-response-body.ts` |
| `NotEnoughPermissionErrorCode` | `notEnoughPermissionErrorCodeSchema` | `src/models/not-enough-permission-error-code.ts` |
| `UserNotFoundErrorCode` | `userNotFoundErrorCodeSchema` | `src/models/user-not-found-error-code.ts` |
| `InternalServerErrorCode` | `internalServerErrorCodeSchema` | `src/models/internal-server-error-code.ts` |

### sortRoadmap

- **Signature**: `sortRoadmap(request?: Roadmaps.SortRoadmapRequest, options?: RequestOptions): ApiPromise<undefined, Roadmaps.SortRoadmapError>`
- **Wire**: `POST /roadmaps/sort`
- **Auth**: `bearerAuth`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `LogChimpError` with `kind: "api"`, an instance of `Roadmaps.SortRoadmapError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"invalidAuthHeaderErrorCode"` [400] `InvalidAuthHeaderErrorCode` · `"roadmapsSortResponse"` [401] `RoadmapsSortResponse` · `"roadmapsSortResponseSortRoadmap"` [403] `RoadmapsSortResponseSortRoadmap` · `"userNotFoundErrorCode"` [404] `UserNotFoundErrorCode` · `"roadmapsSortResponseSortRoadmapOneOf"` [500] `RoadmapsSortResponseSortRoadmapOneOf` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Roadmaps.SortRoadmapRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `SortRoadmapRequestBody` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `SortRoadmapRequestBody` | `sortRoadmapRequestBodySchema` | `src/models/sort-roadmap-request-body.ts` |
| `InvalidAuthHeaderErrorCode` | `invalidAuthHeaderErrorCodeSchema` | `src/models/invalid-auth-header-error-code.ts` |
| `RoadmapsSortResponse` | `roadmapsSortResponseSchema` | `src/models/unions/roadmaps-sort-response.ts` |
| `RoadmapsSortResponseSortRoadmap` | `roadmapsSortResponseSortRoadmapSchema` | `src/models/unions/roadmaps-sort-response-sort-roadmap.ts` |
| `UserNotFoundErrorCode` | `userNotFoundErrorCodeSchema` | `src/models/user-not-found-error-code.ts` |
| `RoadmapsSortResponseSortRoadmapOneOf` | `roadmapsSortResponseSortRoadmapOneOfSchema` | `src/models/unions/roadmaps-sort-response-sort-roadmap-one-of.ts` |

### updateRoadmap

- **Signature**: `updateRoadmap(request?: Roadmaps.UpdateRoadmapRequest, options?: RequestOptions): ApiPromise<UpdateRoadmapResponseBody, Roadmaps.UpdateRoadmapError>`
- **Wire**: `PATCH /roadmaps`
- **Auth**: `bearerAuth`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `UpdateRoadmapResponseBody`
- **Error**: `LogChimpError` with `kind: "api"`, an instance of `Roadmaps.UpdateRoadmapError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"invalidAuthHeaderErrorCode"` [400] `InvalidAuthHeaderErrorCode` · `"roadmapsResponseCreateRoadmap"` [401] `RoadmapsResponseCreateRoadmap` · `"roadmapsResponseCreateRoadmapOneOf"` [403] `RoadmapsResponseCreateRoadmapOneOf` · `"userNotFoundErrorCode"` [404] `UserNotFoundErrorCode` · `"roadmapsResponseCreateRoadmapOneOfOfInternalServerErrorCodeOrLicenseGuardErrorCode"` [500] `RoadmapsResponseCreateRoadmapOneOfOfInternalServerErrorCodeOrLicenseGuardErrorCode` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Roadmaps.UpdateRoadmapRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `UpdateRoadmapRequestBody` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `UpdateRoadmapRequestBody` | `updateRoadmapRequestBodySchema` | `src/models/update-roadmap-request-body.ts` |
| `UpdateRoadmapResponseBody` | `updateRoadmapResponseBodySchema` | `src/models/update-roadmap-response-body.ts` |
| `InvalidAuthHeaderErrorCode` | `invalidAuthHeaderErrorCodeSchema` | `src/models/invalid-auth-header-error-code.ts` |
| `RoadmapsResponseCreateRoadmap` | `roadmapsResponseCreateRoadmapSchema` | `src/models/unions/roadmaps-response-create-roadmap.ts` |
| `RoadmapsResponseCreateRoadmapOneOf` | `roadmapsResponseCreateRoadmapOneOfSchema` | `src/models/unions/roadmaps-response-create-roadmap-one-of.ts` |
| `UserNotFoundErrorCode` | `userNotFoundErrorCodeSchema` | `src/models/user-not-found-error-code.ts` |
| `RoadmapsResponseCreateRoadmapOneOfOfInternalServerErrorCodeOrLicenseGuardErrorCode` | `roadmapsResponseCreateRoadmapOneOfOfInternalServerErrorCodeOrLicenseGuardErrorCodeSchema` | `src/models/unions/roadmaps-response-create-roadmap-one-of-of-internal-server-error-code-or-license-guard-error-code.ts` |

