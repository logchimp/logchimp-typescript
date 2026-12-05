<!-- Generated file — do not edit; regenerated with the SDK. -->

# VotesApi — operations

Accessor: `client.votesApi` · Source: `src/resources/votes-api.ts` · 2 operations · Request and error types: namespace `VotesApi`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `log-chimp`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### addVoteToPost

- **Signature**: `addVoteToPost(request?: VotesApi.AddVoteToPostRequest, options?: RequestOptions): ApiPromise<AddVoteToPostResponseBody, VotesApi.AddVoteToPostError>`
- **Wire**: `POST /votes`
- **Auth**: `bearerAuth`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `AddVoteToPostResponseBody`
- **Error**: `LogChimpError` with `kind: "api"`, an instance of `VotesApi.AddVoteToPostError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"invalidAuthHeaderErrorCode"` [400] `InvalidAuthHeaderErrorCode` · `"votesResponse"` [401] `VotesResponse` · `"votesResponse2"` [403] `VotesResponse` · `"votesResponseAddVoteToPost"` [404] `VotesResponseAddVoteToPost` · `"voteExistsErrorCode"` [409] `VoteExistsErrorCode` · `"internalServerErrorCode"` [500] `InternalServerErrorCode` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `VotesApi.AddVoteToPostRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `AddVoteToPostRequestBody` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `AddVoteToPostRequestBody` | `addVoteToPostRequestBodySchema` | `src/models/add-vote-to-post-request-body.ts` |
| `AddVoteToPostResponseBody` | `addVoteToPostResponseBodySchema` | `src/models/add-vote-to-post-response-body.ts` |
| `InvalidAuthHeaderErrorCode` | `invalidAuthHeaderErrorCodeSchema` | `src/models/invalid-auth-header-error-code.ts` |
| `VotesResponse` | `votesResponseSchema` | `src/models/unions/votes-response.ts` |
| `VotesResponseAddVoteToPost` | `votesResponseAddVoteToPostSchema` | `src/models/unions/votes-response-add-vote-to-post.ts` |
| `VoteExistsErrorCode` | `voteExistsErrorCodeSchema` | `src/models/vote-exists-error-code.ts` |
| `InternalServerErrorCode` | `internalServerErrorCodeSchema` | `src/models/internal-server-error-code.ts` |

### removeVoteFromPost

- **Signature**: `removeVoteFromPost(request?: VotesApi.RemoveVoteFromPostRequest, options?: RequestOptions): ApiPromise<RemoveVoteResponseBody, VotesApi.RemoveVoteFromPostError>`
- **Wire**: `DELETE /votes`
- **Auth**: `bearerAuth`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `RemoveVoteResponseBody`
- **Error**: `LogChimpError` with `kind: "api"`, an instance of `VotesApi.RemoveVoteFromPostError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"invalidAuthHeaderErrorCode"` [400] `InvalidAuthHeaderErrorCode` · `"votesResponse"` [401] `VotesResponse` · `"votesResponse2"` [403] `VotesResponse` · `"votesResponse3"` [404] `VotesResponse` · `"internalServerErrorCode"` [500] `InternalServerErrorCode` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `VotesApi.RemoveVoteFromPostRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `RemoveVoteRequestBody` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `RemoveVoteRequestBody` | `removeVoteRequestBodySchema` | `src/models/remove-vote-request-body.ts` |
| `RemoveVoteResponseBody` | `removeVoteResponseBodySchema` | `src/models/remove-vote-response-body.ts` |
| `InvalidAuthHeaderErrorCode` | `invalidAuthHeaderErrorCodeSchema` | `src/models/invalid-auth-header-error-code.ts` |
| `VotesResponse` | `votesResponseSchema` | `src/models/unions/votes-response.ts` |
| `InternalServerErrorCode` | `internalServerErrorCodeSchema` | `src/models/internal-server-error-code.ts` |

