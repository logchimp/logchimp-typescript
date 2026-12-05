<!-- Generated file — do not edit; regenerated with the SDK. -->

# LogChimpClient — ungrouped operations

Accessor: `client` (the client itself) · Source: `src/client.ts` · 2 operations · Request and error types: namespace `LogChimpClient`

Operations the spec leaves untagged are methods on the client rather than on a resource, so there is no accessor property to go through. The request type still lives in a namespace merged onto the exported class, so you write `LogChimpClient.SearchBoardByNameRequest`.

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `log-chimp`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### searchBoardByName

- **Signature**: `searchBoardByName(request: LogChimpClient.SearchBoardByNameRequest, options?: RequestOptions): ApiPromise<SearchBoardResponseBody, LogChimpClient.SearchBoardByNameError>`
- **Wire**: `GET /boards/search/{name}`
- **Auth**: `bearerAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `SearchBoardResponseBody`
- **Error**: `LogChimpError` with `kind: "api"`, an instance of `LogChimpClient.SearchBoardByNameError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"invalidAuthHeaderErrorCode"` [400] `InvalidAuthHeaderErrorCode` · `"boardsSearchResponse"` [401] `BoardsSearchResponse` · `"boardsSearchResponseSearchBoardByName"` [403] `BoardsSearchResponseSearchBoardByName` · `"userNotFoundErrorCode"` [404] `UserNotFoundErrorCode` · `"boardsSearchResponseSearchBoardByNameOneOf"` [500] `BoardsSearchResponseSearchBoardByNameOneOf` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `LogChimpClient.SearchBoardByNameRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `name` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `SearchBoardResponseBody` | `searchBoardResponseBodySchema` | `src/models/search-board-response-body.ts` |
| `InvalidAuthHeaderErrorCode` | `invalidAuthHeaderErrorCodeSchema` | `src/models/invalid-auth-header-error-code.ts` |
| `BoardsSearchResponse` | `boardsSearchResponseSchema` | `src/models/unions/boards-search-response.ts` |
| `BoardsSearchResponseSearchBoardByName` | `boardsSearchResponseSearchBoardByNameSchema` | `src/models/unions/boards-search-response-search-board-by-name.ts` |
| `UserNotFoundErrorCode` | `userNotFoundErrorCodeSchema` | `src/models/user-not-found-error-code.ts` |
| `BoardsSearchResponseSearchBoardByNameOneOf` | `boardsSearchResponseSearchBoardByNameOneOfSchema` | `src/models/unions/boards-search-response-search-board-by-name-one-of.ts` |

### serviceHealthCheck

- **Signature**: `serviceHealthCheck(options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `GET /api`
- **Auth**: `bearerAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `LogChimpError` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

