<!-- Generated file — do not edit; regenerated with the SDK. -->

# Users — operations

Accessor: `client.users` · Source: `src/resources/users.ts` · 1 operation · Request and error types: namespace `Users`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `log-chimp`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### filterUsers

- **Signature**: `filterUsers(request?: Users.FilterUsersRequest, options?: RequestOptions): ApiPromise<GetUsersResponseBodyFilterUsers, Users.FilterUsersError>`
- **Wire**: `GET /users`
- **Auth**: `bearerAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `GetUsersResponseBodyFilterUsers`
- **Error**: `LogChimpError` with `kind: "api"`, an instance of `Users.FilterUsersError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"invalidAuthHeaderErrorCode"` [400] `InvalidAuthHeaderErrorCode` · `"usersResponse"` [401] `UsersResponse` · `"usersResponse2"` [403] `UsersResponse` · `"userNotFoundErrorCode"` [404] `UserNotFoundErrorCode` · `"internalServerErrorCode"` [500] `InternalServerErrorCode` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Users.FilterUsersRequest` (5):

| Field | Channel | Type | Req | Default |
| --- | --- | --- | --- | --- |
| `first` | `query` | `string` | no | — |
| `after` | `query` | `string` | no | — |
| `page` | `query` | `string` | no | `"1"` |
| `limit` | `query` | `string` | no | `"10"` |
| `created` | `query` | `SortTypeEnumFilterUsers` | no | — |

| Type | Schema value | Source |
| --- | --- | --- |
| `SortTypeEnumFilterUsers` | `sortTypeEnumFilterUsersSchema` | `src/models/sort-type-enum-filter-users.ts` |
| `GetUsersResponseBodyFilterUsers` | `getUsersResponseBodyFilterUsersSchema` | `src/models/unions/get-users-response-body-filter-users.ts` |
| `InvalidAuthHeaderErrorCode` | `invalidAuthHeaderErrorCodeSchema` | `src/models/invalid-auth-header-error-code.ts` |
| `UsersResponse` | `usersResponseSchema` | `src/models/unions/users-response.ts` |
| `UserNotFoundErrorCode` | `userNotFoundErrorCodeSchema` | `src/models/user-not-found-error-code.ts` |
| `InternalServerErrorCode` | `internalServerErrorCodeSchema` | `src/models/internal-server-error-code.ts` |

