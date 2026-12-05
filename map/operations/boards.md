<!-- Generated file — do not edit; regenerated with the SDK. -->

# Boards — operations

Accessor: `client.boards` · Source: `src/resources/boards.ts` · 8 operations · Request and error types: namespace `Boards`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `log-chimp`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### checkBoardName

- **Signature**: `checkBoardName(request?: Boards.CheckBoardNameRequest, options?: RequestOptions): ApiPromise<CheckBoardSlugResponseBody, Boards.CheckBoardNameError>`
- **Deprecated**: the method carries `@deprecated`, so an IDE strikes the call site through; it still works
- **Wire**: `POST /boards/check-name`
- **Auth**: `bearerAuth`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `CheckBoardSlugResponseBody`
- **Error**: `LogChimpError` with `kind: "api"`, an instance of `Boards.CheckBoardNameError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"boardsCheckNameResponse"` [400] `BoardsCheckNameResponse` · `"boardsCheckNameResponseCheckBoardName"` [401] `BoardsCheckNameResponseCheckBoardName` · `"boardsCheckNameResponseCheckBoardNameOneOf"` [403] `BoardsCheckNameResponseCheckBoardNameOneOf` · `"boardsCheckNameResponse2"` [500] `BoardsCheckNameResponse` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Boards.CheckBoardNameRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `CheckBoardNameRequestBody` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `CheckBoardNameRequestBody` | `checkBoardNameRequestBodySchema` | `src/models/check-board-name-request-body.ts` |
| `CheckBoardSlugResponseBody` | `checkBoardSlugResponseBodySchema` | `src/models/check-board-slug-response-body.ts` |
| `BoardsCheckNameResponse` | `boardsCheckNameResponseSchema` | `src/models/unions/boards-check-name-response.ts` |
| `BoardsCheckNameResponseCheckBoardName` | `boardsCheckNameResponseCheckBoardNameSchema` | `src/models/unions/boards-check-name-response-check-board-name.ts` |
| `BoardsCheckNameResponseCheckBoardNameOneOf` | `boardsCheckNameResponseCheckBoardNameOneOfSchema` | `src/models/unions/boards-check-name-response-check-board-name-one-of.ts` |

### checkBoardSlug

- **Signature**: `checkBoardSlug(request?: Boards.CheckBoardSlugRequest, options?: RequestOptions): ApiPromise<CheckBoardSlugResponseBody, Boards.CheckBoardSlugError>`
- **Wire**: `POST /boards/check-slug`
- **Auth**: `bearerAuth`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `CheckBoardSlugResponseBody`
- **Error**: `LogChimpError` with `kind: "api"`, an instance of `Boards.CheckBoardSlugError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"boardsCheckSlugResponse"` [400] `BoardsCheckSlugResponse` · `"boardsCheckSlugResponseCheckBoardSlug"` [401] `BoardsCheckSlugResponseCheckBoardSlug` · `"boardsCheckSlugResponseCheckBoardSlugOneOf"` [403] `BoardsCheckSlugResponseCheckBoardSlugOneOf` · `"userNotFoundErrorCode"` [404] `UserNotFoundErrorCode` · `"boardsCheckSlugResponse2"` [500] `BoardsCheckSlugResponse` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Boards.CheckBoardSlugRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `CheckBoardSlugRequestBody` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `CheckBoardSlugRequestBody` | `checkBoardSlugRequestBodySchema` | `src/models/check-board-slug-request-body.ts` |
| `CheckBoardSlugResponseBody` | `checkBoardSlugResponseBodySchema` | `src/models/check-board-slug-response-body.ts` |
| `BoardsCheckSlugResponse` | `boardsCheckSlugResponseSchema` | `src/models/unions/boards-check-slug-response.ts` |
| `BoardsCheckSlugResponseCheckBoardSlug` | `boardsCheckSlugResponseCheckBoardSlugSchema` | `src/models/unions/boards-check-slug-response-check-board-slug.ts` |
| `BoardsCheckSlugResponseCheckBoardSlugOneOf` | `boardsCheckSlugResponseCheckBoardSlugOneOfSchema` | `src/models/unions/boards-check-slug-response-check-board-slug-one-of.ts` |
| `UserNotFoundErrorCode` | `userNotFoundErrorCodeSchema` | `src/models/user-not-found-error-code.ts` |

### createBoard

- **Signature**: `createBoard(request?: Boards.CreateBoardRequest, options?: RequestOptions): ApiPromise<CreateBoardResponseBody, Boards.CreateBoardError>`
- **Wire**: `POST /boards`
- **Auth**: `bearerAuth`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `CreateBoardResponseBody`
- **Error**: `LogChimpError` with `kind: "api"`, an instance of `Boards.CreateBoardError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"invalidAuthHeaderErrorCode"` [400] `InvalidAuthHeaderErrorCode` · `"boardsResponse"` [401] `BoardsResponse` · `"boardsResponseFilterPublicBoards"` [403] `BoardsResponseFilterPublicBoards` · `"userNotFoundErrorCode"` [404] `UserNotFoundErrorCode` · `"boardsResponseFilterPublicBoardsOneOf"` [500] `BoardsResponseFilterPublicBoardsOneOf` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Boards.CreateBoardRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `CreateBoardRequestBody` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `CreateBoardRequestBody` | `createBoardRequestBodySchema` | `src/models/create-board-request-body.ts` |
| `CreateBoardResponseBody` | `createBoardResponseBodySchema` | `src/models/create-board-response-body.ts` |
| `InvalidAuthHeaderErrorCode` | `invalidAuthHeaderErrorCodeSchema` | `src/models/invalid-auth-header-error-code.ts` |
| `BoardsResponse` | `boardsResponseSchema` | `src/models/unions/boards-response.ts` |
| `BoardsResponseFilterPublicBoards` | `boardsResponseFilterPublicBoardsSchema` | `src/models/unions/boards-response-filter-public-boards.ts` |
| `UserNotFoundErrorCode` | `userNotFoundErrorCodeSchema` | `src/models/user-not-found-error-code.ts` |
| `BoardsResponseFilterPublicBoardsOneOf` | `boardsResponseFilterPublicBoardsOneOfSchema` | `src/models/unions/boards-response-filter-public-boards-one-of.ts` |

### deleteBoard

- **Signature**: `deleteBoard(request?: Boards.DeleteBoardRequest, options?: RequestOptions): ApiPromise<undefined, Boards.DeleteBoardError>`
- **Wire**: `DELETE /boards`
- **Auth**: `bearerAuth`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `LogChimpError` with `kind: "api"`, an instance of `Boards.DeleteBoardError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"invalidAuthHeaderErrorCode"` [400] `InvalidAuthHeaderErrorCode` · `"boardsResponse"` [401] `BoardsResponse` · `"boardsResponseDeleteBoard"` [403] `BoardsResponseDeleteBoard` · `"boardsResponse2"` [404] `BoardsResponse` · `"boardsResponseFilterPublicBoardsOneOf"` [500] `BoardsResponseFilterPublicBoardsOneOf` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Boards.DeleteBoardRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `DeleteBoardRequestBody` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `DeleteBoardRequestBody` | `deleteBoardRequestBodySchema` | `src/models/delete-board-request-body.ts` |
| `InvalidAuthHeaderErrorCode` | `invalidAuthHeaderErrorCodeSchema` | `src/models/invalid-auth-header-error-code.ts` |
| `BoardsResponse` | `boardsResponseSchema` | `src/models/unions/boards-response.ts` |
| `BoardsResponseDeleteBoard` | `boardsResponseDeleteBoardSchema` | `src/models/unions/boards-response-delete-board.ts` |
| `BoardsResponseFilterPublicBoardsOneOf` | `boardsResponseFilterPublicBoardsOneOfSchema` | `src/models/unions/boards-response-filter-public-boards-one-of.ts` |

### filterPublicBoards

- **Signature**: `filterPublicBoards(request?: Boards.FilterPublicBoardsRequest, options?: RequestOptions): ApiPromise<FilterBoardResponseBodyFilterPublicBoards, Boards.FilterPublicBoardsError>`
- **Wire**: `GET /boards`
- **Auth**: `bearerAuth` or anonymous — sent when it is configured, otherwise nothing
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `FilterBoardResponseBodyFilterPublicBoards`
- **Error**: `LogChimpError` with `kind: "api"`, an instance of `Boards.FilterPublicBoardsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"invalidAuthHeaderErrorCode"` [400] `InvalidAuthHeaderErrorCode` · `"boardsResponse"` [401] `BoardsResponse` · `"boardsResponseFilterPublicBoards"` [403] `BoardsResponseFilterPublicBoards` · `"boardsResponseFilterPublicBoardsOneOf"` [500] `BoardsResponseFilterPublicBoardsOneOf` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Boards.FilterPublicBoardsRequest` (5):

| Field | Channel | Type | Req | Default |
| --- | --- | --- | --- | --- |
| `first` | `query` | `string` | no | — |
| `after` | `query` | `string` | no | — |
| `created` | `query` | `SortTypeEnumVariantGbnowg` | no | — |
| `limit` | `query` | `string` | no | `"10"` |
| `page` | `query` | `string` | no | `"1"` |

| Type | Schema value | Source |
| --- | --- | --- |
| `SortTypeEnumVariantGbnowg` | `sortTypeEnumVariantGbnowgSchema` | `src/models/sort-type-enum-variant-gbnowg.ts` |
| `FilterBoardResponseBodyFilterPublicBoards` | `filterBoardResponseBodyFilterPublicBoardsSchema` | `src/models/unions/filter-board-response-body-filter-public-boards.ts` |
| `InvalidAuthHeaderErrorCode` | `invalidAuthHeaderErrorCodeSchema` | `src/models/invalid-auth-header-error-code.ts` |
| `BoardsResponse` | `boardsResponseSchema` | `src/models/unions/boards-response.ts` |
| `BoardsResponseFilterPublicBoards` | `boardsResponseFilterPublicBoardsSchema` | `src/models/unions/boards-response-filter-public-boards.ts` |
| `BoardsResponseFilterPublicBoardsOneOf` | `boardsResponseFilterPublicBoardsOneOfSchema` | `src/models/unions/boards-response-filter-public-boards-one-of.ts` |

### getBoardByUrl

- **Signature**: `getBoardByUrl(request: Boards.GetBoardByUrlRequest, options?: RequestOptions): ApiPromise<GetBoardByUrlResponseBody, Boards.GetBoardByUrlError>`
- **Wire**: `GET /boards/{url}`
- **Auth**: `bearerAuth` or anonymous — sent when it is configured, otherwise nothing
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `GetBoardByUrlResponseBody`
- **Error**: `LogChimpError` with `kind: "api"`, an instance of `Boards.GetBoardByUrlError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"boardsResponseGetBoardByUrl"` [403] `BoardsResponseGetBoardByUrl` · `"boardsResponseFilterPublicBoardsOneOf"` [404] `BoardsResponseFilterPublicBoardsOneOf` · `"boardsResponseFilterPublicBoardsOneOf2"` [500] `BoardsResponseFilterPublicBoardsOneOf` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Boards.GetBoardByUrlRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `url` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `GetBoardByUrlResponseBody` | `getBoardByUrlResponseBodySchema` | `src/models/get-board-by-url-response-body.ts` |
| `BoardsResponseGetBoardByUrl` | `boardsResponseGetBoardByUrlSchema` | `src/models/unions/boards-response-get-board-by-url.ts` |
| `BoardsResponseFilterPublicBoardsOneOf` | `boardsResponseFilterPublicBoardsOneOfSchema` | `src/models/unions/boards-response-filter-public-boards-one-of.ts` |

### listBoards

- **Signature**: `listBoards(request?: Boards.ListBoardsRequest, options?: RequestOptions): ApiPromise<GetBoardsResponseBody, Boards.ListBoardsError>`
- **Wire**: `GET /boards/get`
- **Auth**: `bearerAuth` or anonymous — sent when it is configured, otherwise nothing
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `GetBoardsResponseBody`
- **Error**: `LogChimpError` with `kind: "api"`, an instance of `Boards.ListBoardsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"boardsGetResponse"` [403] `BoardsGetResponse` · `"boardsGetResponseListBoards"` [500] `BoardsGetResponseListBoards` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Boards.ListBoardsRequest` (3):

| Field | Channel | Type | Req | Default |
| --- | --- | --- | --- | --- |
| `created` | `query` | `SortTypeEnumVariantGbnowg` | no | — |
| `limit` | `query` | `string` | no | `"10"` |
| `page` | `query` | `string` | no | `"1"` |

| Type | Schema value | Source |
| --- | --- | --- |
| `SortTypeEnumVariantGbnowg` | `sortTypeEnumVariantGbnowgSchema` | `src/models/sort-type-enum-variant-gbnowg.ts` |
| `GetBoardsResponseBody` | `getBoardsResponseBodySchema` | `src/models/get-boards-response-body.ts` |
| `BoardsGetResponse` | `boardsGetResponseSchema` | `src/models/unions/boards-get-response.ts` |
| `BoardsGetResponseListBoards` | `boardsGetResponseListBoardsSchema` | `src/models/unions/boards-get-response-list-boards.ts` |

### updateBoard

- **Signature**: `updateBoard(request?: Boards.UpdateBoardRequest, options?: RequestOptions): ApiPromise<UpdateBoardResponseBody, Boards.UpdateBoardError>`
- **Wire**: `PATCH /boards`
- **Auth**: `bearerAuth`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `UpdateBoardResponseBody`
- **Error**: `LogChimpError` with `kind: "api"`, an instance of `Boards.UpdateBoardError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"invalidAuthHeaderErrorCode"` [400] `InvalidAuthHeaderErrorCode` · `"boardsResponse"` [401] `BoardsResponse` · `"boardsResponseFilterPublicBoards"` [403] `BoardsResponseFilterPublicBoards` · `"boardsResponse2"` [404] `BoardsResponse` · `"boardsResponseFilterPublicBoardsOneOf"` [500] `BoardsResponseFilterPublicBoardsOneOf` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Boards.UpdateBoardRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `UpdateBoardRequestBody` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `UpdateBoardRequestBody` | `updateBoardRequestBodySchema` | `src/models/update-board-request-body.ts` |
| `UpdateBoardResponseBody` | `updateBoardResponseBodySchema` | `src/models/update-board-response-body.ts` |
| `InvalidAuthHeaderErrorCode` | `invalidAuthHeaderErrorCodeSchema` | `src/models/invalid-auth-header-error-code.ts` |
| `BoardsResponse` | `boardsResponseSchema` | `src/models/unions/boards-response.ts` |
| `BoardsResponseFilterPublicBoards` | `boardsResponseFilterPublicBoardsSchema` | `src/models/unions/boards-response-filter-public-boards.ts` |
| `BoardsResponseFilterPublicBoardsOneOf` | `boardsResponseFilterPublicBoardsOneOfSchema` | `src/models/unions/boards-response-filter-public-boards-one-of.ts` |

