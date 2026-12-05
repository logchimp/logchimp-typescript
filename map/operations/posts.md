<!-- Generated file — do not edit; regenerated with the SDK. -->

# Posts — operations

Accessor: `client.posts` · Source: `src/resources/posts.ts` · 8 operations · Request and error types: namespace `Posts`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `log-chimp`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### addVoteOnBehalfOfUser

- **Signature**: `addVoteOnBehalfOfUser(request: Posts.AddVoteOnBehalfOfUserRequest, options?: RequestOptions): ApiPromise<AddVoteOnBehalfOfUserResponseBody, Posts.AddVoteOnBehalfOfUserError>`
- **Wire**: `POST /posts/{post_id}/votes/{user_id}`
- **Auth**: `bearerAuth`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `AddVoteOnBehalfOfUserResponseBody`
- **Error**: `LogChimpError` with `kind: "api"`, an instance of `Posts.AddVoteOnBehalfOfUserError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"invalidAuthHeaderErrorCode"` [400] `InvalidAuthHeaderErrorCode` · `"postsVotesResponseAddVoteOnBehalfOfUser"` [401] `PostsVotesResponseAddVoteOnBehalfOfUser` · `"postsVotesResponseAddVoteOnBehalfOfUserOneOf"` [403] `PostsVotesResponseAddVoteOnBehalfOfUserOneOf` · `"postsVotesResponseAddVoteOnBehalfOfUserOneOfOfUserNotFoundErrorCodeOrPostNotFoundErrorCode"` [404] `PostsVotesResponseAddVoteOnBehalfOfUserOneOfOfUserNotFoundErrorCodeOrPostNotFoundErrorCode` · `"postsVotesResponseAddVoteOnBehalfOfUserOneOfOfUserNotFoundErrorCodeOrPostNotFoundErrorCode2"` [500] `PostsVotesResponseAddVoteOnBehalfOfUserOneOfOfUserNotFoundErrorCodeOrPostNotFoundErrorCode` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Posts.AddVoteOnBehalfOfUserRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `postId` | `path` | `post_id` | `string` | yes |
| `userId` | `path` | `user_id` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `AddVoteOnBehalfOfUserResponseBody` | `addVoteOnBehalfOfUserResponseBodySchema` | `src/models/add-vote-on-behalf-of-user-response-body.ts` |
| `InvalidAuthHeaderErrorCode` | `invalidAuthHeaderErrorCodeSchema` | `src/models/invalid-auth-header-error-code.ts` |
| `PostsVotesResponseAddVoteOnBehalfOfUser` | `postsVotesResponseAddVoteOnBehalfOfUserSchema` | `src/models/unions/posts-votes-response-add-vote-on-behalf-of-user.ts` |
| `PostsVotesResponseAddVoteOnBehalfOfUserOneOf` | `postsVotesResponseAddVoteOnBehalfOfUserOneOfSchema` | `src/models/unions/posts-votes-response-add-vote-on-behalf-of-user-one-of.ts` |
| `PostsVotesResponseAddVoteOnBehalfOfUserOneOfOfUserNotFoundErrorCodeOrPostNotFoundErrorCode` | `postsVotesResponseAddVoteOnBehalfOfUserOneOfOfUserNotFoundErrorCodeOrPostNotFoundErrorCodeSchema` | `src/models/unions/posts-votes-response-add-vote-on-behalf-of-user-one-of-of-user-not-found-error-code-or-post-not-found-error-code.ts` |

### createPost

- **Signature**: `createPost(request?: Posts.CreatePostRequest, options?: RequestOptions): ApiPromise<CreatePostResponseBody, Posts.CreatePostError>`
- **Wire**: `POST /posts`
- **Auth**: `bearerAuth`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `CreatePostResponseBody`
- **Error**: `LogChimpError` with `kind: "api"`, an instance of `Posts.CreatePostError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"invalidAuthHeaderErrorCode"` [400] `InvalidAuthHeaderErrorCode` · `"postsResponse"` [401] `PostsResponse` · `"postsResponse2"` [403] `PostsResponse` · `"userNotFoundErrorCode"` [404] `UserNotFoundErrorCode` · `"internalServerErrorCode"` [500] `InternalServerErrorCode` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Posts.CreatePostRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `CreatePostRequestBody` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `CreatePostRequestBody` | `createPostRequestBodySchema` | `src/models/create-post-request-body.ts` |
| `CreatePostResponseBody` | `createPostResponseBodySchema` | `src/models/create-post-response-body.ts` |
| `InvalidAuthHeaderErrorCode` | `invalidAuthHeaderErrorCodeSchema` | `src/models/invalid-auth-header-error-code.ts` |
| `PostsResponse` | `postsResponseSchema` | `src/models/unions/posts-response.ts` |
| `UserNotFoundErrorCode` | `userNotFoundErrorCodeSchema` | `src/models/user-not-found-error-code.ts` |
| `InternalServerErrorCode` | `internalServerErrorCodeSchema` | `src/models/internal-server-error-code.ts` |

### deletePost

- **Signature**: `deletePost(request?: Posts.DeletePostRequest, options?: RequestOptions): ApiPromise<undefined, Posts.DeletePostError>`
- **Wire**: `DELETE /posts`
- **Auth**: `bearerAuth`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `LogChimpError` with `kind: "api"`, an instance of `Posts.DeletePostError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"invalidAuthHeaderErrorCode"` [400] `InvalidAuthHeaderErrorCode` · `"postsResponse"` [401] `PostsResponse` · `"postsResponse2"` [403] `PostsResponse` · `"postsResponseUpdatePost"` [404] `PostsResponseUpdatePost` · `"internalServerErrorCode"` [500] `InternalServerErrorCode` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Posts.DeletePostRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `DeletePostByIdRequestBody` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `DeletePostByIdRequestBody` | `deletePostByIdRequestBodySchema` | `src/models/delete-post-by-id-request-body.ts` |
| `InvalidAuthHeaderErrorCode` | `invalidAuthHeaderErrorCodeSchema` | `src/models/invalid-auth-header-error-code.ts` |
| `PostsResponse` | `postsResponseSchema` | `src/models/unions/posts-response.ts` |
| `PostsResponseUpdatePost` | `postsResponseUpdatePostSchema` | `src/models/unions/posts-response-update-post.ts` |
| `InternalServerErrorCode` | `internalServerErrorCodeSchema` | `src/models/internal-server-error-code.ts` |

### filterPosts

- **Signature**: `filterPosts(request?: Posts.FilterPostsRequest, options?: RequestOptions): ApiPromise<GetFilterPostResponseBodyFilterPosts, Posts.FilterPostsError>`
- **Wire**: `POST /posts/get`
- **Auth**: `bearerAuth` or anonymous — sent when it is configured, otherwise nothing
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `GetFilterPostResponseBodyFilterPosts`
- **Error**: `LogChimpError` with `kind: "api"`, an instance of `Posts.FilterPostsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"postsGetResponseFilterPostsOneOf"` [400] `PostsGetResponseFilterPostsOneOf` · `"postsGetResponseFilterPostsOneOfFilterPosts"` [403] `PostsGetResponseFilterPostsOneOfFilterPosts` · `"internalServerErrorCode"` [500] `InternalServerErrorCode` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Posts.FilterPostsRequest` (4):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `first` | `query` | `string` | no |
| `after` | `query` | `string` | no |
| `created` | `query` | `SortTypeEnum` | no |
| `body` | `body` | `GetFilterPostRequestBody` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `SortTypeEnum` | `sortTypeEnumSchema` | `src/models/sort-type-enum.ts` |
| `GetFilterPostRequestBody` | `getFilterPostRequestBodySchema` | `src/models/get-filter-post-request-body.ts` |
| `GetFilterPostResponseBodyFilterPosts` | `getFilterPostResponseBodyFilterPostsSchema` | `src/models/unions/get-filter-post-response-body-filter-posts.ts` |
| `PostsGetResponseFilterPostsOneOf` | `postsGetResponseFilterPostsOneOfSchema` | `src/models/unions/posts-get-response-filter-posts-one-of.ts` |
| `PostsGetResponseFilterPostsOneOfFilterPosts` | `postsGetResponseFilterPostsOneOfFilterPostsSchema` | `src/models/unions/posts-get-response-filter-posts-one-of-filter-posts.ts` |
| `InternalServerErrorCode` | `internalServerErrorCodeSchema` | `src/models/internal-server-error-code.ts` |

### getPostVotes

- **Signature**: `getPostVotes(request: Posts.GetPostVotesRequest, options?: RequestOptions): ApiPromise<GetPostVotesResponseBody, Posts.GetPostVotesError>`
- **Wire**: `GET /posts/{post_id}/votes`
- **Auth**: `bearerAuth` or anonymous — sent when it is configured, otherwise nothing
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `GetPostVotesResponseBody`
- **Error**: `LogChimpError` with `kind: "api"`, an instance of `Posts.GetPostVotesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"postsVotesResponse"` [403] `PostsVotesResponse` · `"postNotFoundErrorCode"` [404] `PostNotFoundErrorCode` · `"internalServerErrorCode"` [500] `InternalServerErrorCode` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Posts.GetPostVotesRequest` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `postId` | `path` | `post_id` | `string` | yes |
| `first` | `query` | — | `string` | no |
| `after` | `query` | — | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `GetPostVotesResponseBody` | `getPostVotesResponseBodySchema` | `src/models/get-post-votes-response-body.ts` |
| `PostsVotesResponse` | `postsVotesResponseSchema` | `src/models/unions/posts-votes-response.ts` |
| `PostNotFoundErrorCode` | `postNotFoundErrorCodeSchema` | `src/models/post-not-found-error-code.ts` |
| `InternalServerErrorCode` | `internalServerErrorCodeSchema` | `src/models/internal-server-error-code.ts` |

### postBySlug

- **Signature**: `postBySlug(request?: Posts.PostBySlugRequest, options?: RequestOptions): ApiPromise<GetPostBySlugResponseBody, Posts.PostBySlugError>`
- **Wire**: `POST /posts/slug`
- **Auth**: `bearerAuth` or anonymous — sent when it is configured, otherwise nothing
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `GetPostBySlugResponseBody`
- **Error**: `LogChimpError` with `kind: "api"`, an instance of `Posts.PostBySlugError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"postsSlugResponse"` [403] `PostsSlugResponse` · `"postNotFoundErrorCode"` [404] `PostNotFoundErrorCode` · `"internalServerErrorCode"` [500] `InternalServerErrorCode` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Posts.PostBySlugRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `GetPostBySlugRequestBody` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `GetPostBySlugRequestBody` | `getPostBySlugRequestBodySchema` | `src/models/get-post-by-slug-request-body.ts` |
| `GetPostBySlugResponseBody` | `getPostBySlugResponseBodySchema` | `src/models/get-post-by-slug-response-body.ts` |
| `PostsSlugResponse` | `postsSlugResponseSchema` | `src/models/unions/posts-slug-response.ts` |
| `PostNotFoundErrorCode` | `postNotFoundErrorCodeSchema` | `src/models/post-not-found-error-code.ts` |
| `InternalServerErrorCode` | `internalServerErrorCodeSchema` | `src/models/internal-server-error-code.ts` |

### removeVoteOnBehalfOfUser

- **Signature**: `removeVoteOnBehalfOfUser(request: Posts.RemoveVoteOnBehalfOfUserRequest, options?: RequestOptions): ApiPromise<undefined, Posts.RemoveVoteOnBehalfOfUserError>`
- **Wire**: `DELETE /posts/{post_id}/votes/{user_id}`
- **Auth**: `bearerAuth`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `LogChimpError` with `kind: "api"`, an instance of `Posts.RemoveVoteOnBehalfOfUserError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"invalidAuthHeaderErrorCode"` [400] `InvalidAuthHeaderErrorCode` · `"postsVotesResponseAddVoteOnBehalfOfUser"` [401] `PostsVotesResponseAddVoteOnBehalfOfUser` · `"postsVotesResponseAddVoteOnBehalfOfUserOneOf"` [403] `PostsVotesResponseAddVoteOnBehalfOfUserOneOf` · `"postsVotesResponseAddVoteOnBehalfOfUserOneOfOfUserNotFoundErrorCodeOrPostNotFoundErrorCode"` [404] `PostsVotesResponseAddVoteOnBehalfOfUserOneOfOfUserNotFoundErrorCodeOrPostNotFoundErrorCode` · `"postsVotesResponseAddVoteOnBehalfOfUserOneOfOfUserNotFoundErrorCodeOrPostNotFoundErrorCode2"` [500] `PostsVotesResponseAddVoteOnBehalfOfUserOneOfOfUserNotFoundErrorCodeOrPostNotFoundErrorCode` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Posts.RemoveVoteOnBehalfOfUserRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `postId` | `path` | `post_id` | `string` | yes |
| `userId` | `path` | `user_id` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `InvalidAuthHeaderErrorCode` | `invalidAuthHeaderErrorCodeSchema` | `src/models/invalid-auth-header-error-code.ts` |
| `PostsVotesResponseAddVoteOnBehalfOfUser` | `postsVotesResponseAddVoteOnBehalfOfUserSchema` | `src/models/unions/posts-votes-response-add-vote-on-behalf-of-user.ts` |
| `PostsVotesResponseAddVoteOnBehalfOfUserOneOf` | `postsVotesResponseAddVoteOnBehalfOfUserOneOfSchema` | `src/models/unions/posts-votes-response-add-vote-on-behalf-of-user-one-of.ts` |
| `PostsVotesResponseAddVoteOnBehalfOfUserOneOfOfUserNotFoundErrorCodeOrPostNotFoundErrorCode` | `postsVotesResponseAddVoteOnBehalfOfUserOneOfOfUserNotFoundErrorCodeOrPostNotFoundErrorCodeSchema` | `src/models/unions/posts-votes-response-add-vote-on-behalf-of-user-one-of-of-user-not-found-error-code-or-post-not-found-error-code.ts` |

### updatePost

- **Signature**: `updatePost(request?: Posts.UpdatePostRequest, options?: RequestOptions): ApiPromise<UpdatePostResponseBody, Posts.UpdatePostError>`
- **Wire**: `PATCH /posts`
- **Auth**: `bearerAuth`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `UpdatePostResponseBody`
- **Error**: `LogChimpError` with `kind: "api"`, an instance of `Posts.UpdatePostError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"invalidAuthHeaderErrorCode"` [400] `InvalidAuthHeaderErrorCode` · `"postsResponse"` [401] `PostsResponse` · `"postsResponse2"` [403] `PostsResponse` · `"postsResponseUpdatePost"` [404] `PostsResponseUpdatePost` · `"internalServerErrorCode"` [500] `InternalServerErrorCode` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Posts.UpdatePostRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `UpdatePostEeRequestBody` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `UpdatePostEeRequestBody` | `updatePostEeRequestBodySchema` | `src/models/update-post-ee-request-body.ts` |
| `UpdatePostResponseBody` | `updatePostResponseBodySchema` | `src/models/update-post-response-body.ts` |
| `InvalidAuthHeaderErrorCode` | `invalidAuthHeaderErrorCodeSchema` | `src/models/invalid-auth-header-error-code.ts` |
| `PostsResponse` | `postsResponseSchema` | `src/models/unions/posts-response.ts` |
| `PostsResponseUpdatePost` | `postsResponseUpdatePostSchema` | `src/models/unions/posts-response-update-post.ts` |
| `InternalServerErrorCode` | `internalServerErrorCodeSchema` | `src/models/internal-server-error-code.ts` |

