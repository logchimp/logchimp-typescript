<!-- Generated file — do not edit; regenerated with the SDK. -->

# Roles — operations

Accessor: `client.roles` · Source: `src/resources/roles.ts` · 6 operations · Request and error types: namespace `Roles`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `log-chimp`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### assignRoleToUser

- **Signature**: `assignRoleToUser(request: Roles.AssignRoleToUserRequest, options?: RequestOptions): ApiPromise<AssignRoleToUserResponseBody, Roles.AssignRoleToUserError>`
- **Wire**: `PUT /roles/{role_id}/users/{user_id}`
- **Auth**: `bearerAuth`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `AssignRoleToUserResponseBody`
- **Error**: `LogChimpError` with `kind: "api"`, an instance of `Roles.AssignRoleToUserError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"rolesUsersResponse"` [400] `RolesUsersResponse` · `"rolesUsersResponseAssignRoleToUser"` [401] `RolesUsersResponseAssignRoleToUser` · `"rolesUsersResponseAssignRoleToUserOneOf"` [403] `RolesUsersResponseAssignRoleToUserOneOf` · `"rolesUsersResponse2"` [404] `RolesUsersResponse` · `"rolesUsersResponse3"` [500] `RolesUsersResponse` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Roles.AssignRoleToUserRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `roleId` | `path` | `role_id` | `string` | yes |
| `userId` | `path` | `user_id` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `AssignRoleToUserResponseBody` | `assignRoleToUserResponseBodySchema` | `src/models/unions/assign-role-to-user-response-body.ts` |
| `RolesUsersResponse` | `rolesUsersResponseSchema` | `src/models/unions/roles-users-response.ts` |
| `RolesUsersResponseAssignRoleToUser` | `rolesUsersResponseAssignRoleToUserSchema` | `src/models/unions/roles-users-response-assign-role-to-user.ts` |
| `RolesUsersResponseAssignRoleToUserOneOf` | `rolesUsersResponseAssignRoleToUserOneOfSchema` | `src/models/unions/roles-users-response-assign-role-to-user-one-of.ts` |

### createRole

- **Signature**: `createRole(options?: RequestOptions): ApiPromise<CreateRoleResponseBody, Roles.CreateRoleError>`
- **Wire**: `POST /roles`
- **Auth**: `bearerAuth`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `CreateRoleResponseBody`
- **Error**: `LogChimpError` with `kind: "api"`, an instance of `Roles.CreateRoleError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"invalidAuthHeaderErrorCode"` [400] `InvalidAuthHeaderErrorCode` · `"rolesResponse"` [401] `RolesResponse` · `"rolesResponseFilterRoles"` [403] `RolesResponseFilterRoles` · `"userNotFoundErrorCode"` [404] `UserNotFoundErrorCode` · `"rolesResponseFilterRolesOneOf"` [500] `RolesResponseFilterRolesOneOf` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

| Type | Schema value | Source |
| --- | --- | --- |
| `CreateRoleResponseBody` | `createRoleResponseBodySchema` | `src/models/create-role-response-body.ts` |
| `InvalidAuthHeaderErrorCode` | `invalidAuthHeaderErrorCodeSchema` | `src/models/invalid-auth-header-error-code.ts` |
| `RolesResponse` | `rolesResponseSchema` | `src/models/unions/roles-response.ts` |
| `RolesResponseFilterRoles` | `rolesResponseFilterRolesSchema` | `src/models/unions/roles-response-filter-roles.ts` |
| `UserNotFoundErrorCode` | `userNotFoundErrorCodeSchema` | `src/models/user-not-found-error-code.ts` |
| `RolesResponseFilterRolesOneOf` | `rolesResponseFilterRolesOneOfSchema` | `src/models/unions/roles-response-filter-roles-one-of.ts` |

### filterRoles

- **Signature**: `filterRoles(request?: Roles.FilterRolesRequest, options?: RequestOptions): ApiPromise<GetFilterRolesResponseBody, Roles.FilterRolesError>`
- **Wire**: `GET /roles`
- **Auth**: `bearerAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `GetFilterRolesResponseBody`
- **Error**: `LogChimpError` with `kind: "api"`, an instance of `Roles.FilterRolesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"invalidAuthHeaderErrorCode"` [400] `InvalidAuthHeaderErrorCode` · `"rolesResponse"` [401] `RolesResponse` · `"rolesResponseFilterRoles"` [403] `RolesResponseFilterRoles` · `"userNotFoundErrorCode"` [404] `UserNotFoundErrorCode` · `"rolesResponseFilterRolesOneOf"` [500] `RolesResponseFilterRolesOneOf` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Roles.FilterRolesRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `first` | `query` | `string` | no |
| `after` | `query` | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `GetFilterRolesResponseBody` | `getFilterRolesResponseBodySchema` | `src/models/get-filter-roles-response-body.ts` |
| `InvalidAuthHeaderErrorCode` | `invalidAuthHeaderErrorCodeSchema` | `src/models/invalid-auth-header-error-code.ts` |
| `RolesResponse` | `rolesResponseSchema` | `src/models/unions/roles-response.ts` |
| `RolesResponseFilterRoles` | `rolesResponseFilterRolesSchema` | `src/models/unions/roles-response-filter-roles.ts` |
| `UserNotFoundErrorCode` | `userNotFoundErrorCodeSchema` | `src/models/user-not-found-error-code.ts` |
| `RolesResponseFilterRolesOneOf` | `rolesResponseFilterRolesOneOfSchema` | `src/models/unions/roles-response-filter-roles-one-of.ts` |

### getRoleById

- **Signature**: `getRoleById(request: Roles.GetRoleByIdRequest, options?: RequestOptions): ApiPromise<GetRoleByIdResponseBody, Roles.GetRoleByIdError>`
- **Wire**: `GET /roles/{role_id}`
- **Auth**: `bearerAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `GetRoleByIdResponseBody`
- **Error**: `LogChimpError` with `kind: "api"`, an instance of `Roles.GetRoleByIdError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"rolesResponseFilterRolesOneOf"` [400] `RolesResponseFilterRolesOneOf` · `"rolesResponse"` [401] `RolesResponse` · `"rolesResponseFilterRoles"` [403] `RolesResponseFilterRoles` · `"rolesResponseFilterRolesOneOf2"` [404] `RolesResponseFilterRolesOneOf` · `"rolesResponseFilterRolesOneOf3"` [500] `RolesResponseFilterRolesOneOf` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Roles.GetRoleByIdRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `roleId` | `path` | `role_id` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `GetRoleByIdResponseBody` | `getRoleByIdResponseBodySchema` | `src/models/get-role-by-id-response-body.ts` |
| `RolesResponseFilterRolesOneOf` | `rolesResponseFilterRolesOneOfSchema` | `src/models/unions/roles-response-filter-roles-one-of.ts` |
| `RolesResponse` | `rolesResponseSchema` | `src/models/unions/roles-response.ts` |
| `RolesResponseFilterRoles` | `rolesResponseFilterRolesSchema` | `src/models/unions/roles-response-filter-roles.ts` |

### unassignRoleFromUser

- **Signature**: `unassignRoleFromUser(request: Roles.UnassignRoleFromUserRequest, options?: RequestOptions): ApiPromise<undefined, Roles.UnassignRoleFromUserError>`
- **Wire**: `DELETE /roles/{role_id}/users/{user_id}`
- **Auth**: `bearerAuth`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `LogChimpError` with `kind: "api"`, an instance of `Roles.UnassignRoleFromUserError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"rolesUsersResponse"` [400] `RolesUsersResponse` · `"rolesUsersResponseAssignRoleToUser"` [401] `RolesUsersResponseAssignRoleToUser` · `"rolesUsersResponseAssignRoleToUserOneOf"` [403] `RolesUsersResponseAssignRoleToUserOneOf` · `"rolesUsersResponse2"` [404] `RolesUsersResponse` · `"rolesUsersResponse3"` [500] `RolesUsersResponse` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Roles.UnassignRoleFromUserRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `roleId` | `path` | `role_id` | `string` | yes |
| `userId` | `path` | `user_id` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `RolesUsersResponse` | `rolesUsersResponseSchema` | `src/models/unions/roles-users-response.ts` |
| `RolesUsersResponseAssignRoleToUser` | `rolesUsersResponseAssignRoleToUserSchema` | `src/models/unions/roles-users-response-assign-role-to-user.ts` |
| `RolesUsersResponseAssignRoleToUserOneOf` | `rolesUsersResponseAssignRoleToUserOneOfSchema` | `src/models/unions/roles-users-response-assign-role-to-user-one-of.ts` |

### updateRole

- **Signature**: `updateRole(request?: Roles.UpdateRoleRequest, options?: RequestOptions): ApiPromise<UpdateRoleResponseBody, Roles.UpdateRoleError>`
- **Wire**: `PATCH /roles`
- **Auth**: `bearerAuth`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `UpdateRoleResponseBody`
- **Error**: `LogChimpError` with `kind: "api"`, an instance of `Roles.UpdateRoleError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"rolesResponseFilterRolesOneOf"` [400] `RolesResponseFilterRolesOneOf` · `"rolesResponse"` [401] `RolesResponse` · `"rolesResponseFilterRoles"` [403] `RolesResponseFilterRoles` · `"rolesResponseFilterRolesOneOf2"` [404] `RolesResponseFilterRolesOneOf` · `"rolesResponseFilterRolesOneOf3"` [500] `RolesResponseFilterRolesOneOf` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Roles.UpdateRoleRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `UpdateRoleRequestBody` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `UpdateRoleRequestBody` | `updateRoleRequestBodySchema` | `src/models/update-role-request-body.ts` |
| `UpdateRoleResponseBody` | `updateRoleResponseBodySchema` | `src/models/update-role-response-body.ts` |
| `RolesResponseFilterRolesOneOf` | `rolesResponseFilterRolesOneOfSchema` | `src/models/unions/roles-response-filter-roles-one-of.ts` |
| `RolesResponse` | `rolesResponseSchema` | `src/models/unions/roles-response.ts` |
| `RolesResponseFilterRoles` | `rolesResponseFilterRolesSchema` | `src/models/unions/roles-response-filter-roles.ts` |

