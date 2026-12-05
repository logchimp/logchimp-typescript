<!-- Generated file — do not edit; regenerated with the SDK. -->

# Activity — operations

Accessor: `client.activity` · Source: `src/resources/activity.ts` · 4 operations · Request and error types: namespace `Activity`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `log-chimp`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### deleteComment

- **Signature**: `deleteComment(request: Activity.DeleteCommentRequest, options?: RequestOptions): ApiPromise<undefined, Activity.DeleteCommentError>`
- **Wire**: `DELETE /posts/{post_id}/comments/{comment_id}`
- **Auth**: `bearerAuth`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `LogChimpError` with `kind: "api"`, an instance of `Activity.DeleteCommentError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"invalidAuthHeaderErrorCode"` [400] `InvalidAuthHeaderErrorCode` · `"postsCommentsResponse"` [401] `PostsCommentsResponse` · `"postsCommentsResponsePostComment"` [403] `PostsCommentsResponsePostComment` · `"postsCommentsResponse2"` [404] `PostsCommentsResponse` · `"internalServerErrorCode"` [500] `InternalServerErrorCode` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Activity.DeleteCommentRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `postId` | `path` | `post_id` | `string` | yes |
| `commentId` | `path` | `comment_id` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `InvalidAuthHeaderErrorCode` | `invalidAuthHeaderErrorCodeSchema` | `src/models/invalid-auth-header-error-code.ts` |
| `PostsCommentsResponse` | `postsCommentsResponseSchema` | `src/models/unions/posts-comments-response.ts` |
| `PostsCommentsResponsePostComment` | `postsCommentsResponsePostCommentSchema` | `src/models/unions/posts-comments-response-post-comment.ts` |
| `InternalServerErrorCode` | `internalServerErrorCodeSchema` | `src/models/internal-server-error-code.ts` |

### getPostActivity

- **Signature**: `getPostActivity(request: Activity.GetPostActivityRequest, options?: RequestOptions): ApiPromise<GetPostActivityResponseBody, Activity.GetPostActivityError>`
- **Wire**: `GET /posts/{post_id}/activity`
- **Auth**: `bearerAuth` or anonymous — sent when it is configured, otherwise nothing
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `GetPostActivityResponseBody`
- **Error**: `LogChimpError` with `kind: "api"`, an instance of `Activity.GetPostActivityError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"postsActivityResponse"` [403] `PostsActivityResponse` · `"postNotFoundErrorCode"` [404] `PostNotFoundErrorCode` · `"internalServerErrorCode"` [500] `InternalServerErrorCode` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Activity.GetPostActivityRequest` (4):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `postId` | `path` | `post_id` | `string` | yes |
| `visibility` | `query` | — | `PostActivityVisibilityEnum` | no |
| `page` | `query` | — | `string` | no |
| `limit` | `query` | — | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `PostActivityVisibilityEnum` | `postActivityVisibilityEnumSchema` | `src/models/post-activity-visibility-enum.ts` |
| `GetPostActivityResponseBody` | `getPostActivityResponseBodySchema` | `src/models/get-post-activity-response-body.ts` |
| `PostsActivityResponse` | `postsActivityResponseSchema` | `src/models/unions/posts-activity-response.ts` |
| `PostNotFoundErrorCode` | `postNotFoundErrorCodeSchema` | `src/models/post-not-found-error-code.ts` |
| `InternalServerErrorCode` | `internalServerErrorCodeSchema` | `src/models/internal-server-error-code.ts` |

### postComment

- **Signature**: `postComment(request: Activity.PostCommentRequest, options?: RequestOptions): ApiPromise<CreatePostCommentResponseBody, Activity.PostCommentError>`
- **Wire**: `POST /posts/{post_id}/comments`
- **Auth**: `bearerAuth`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `CreatePostCommentResponseBody`
- **Error**: `LogChimpError` with `kind: "api"`, an instance of `Activity.PostCommentError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"invalidAuthHeaderErrorCode"` [400] `InvalidAuthHeaderErrorCode` · `"postsCommentsResponse"` [401] `PostsCommentsResponse` · `"postsCommentsResponsePostComment"` [403] `PostsCommentsResponsePostComment` · `"postsCommentsResponsePostCommentOneOf"` [404] `PostsCommentsResponsePostCommentOneOf` · `"internalServerErrorCode"` [500] `InternalServerErrorCode` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Activity.PostCommentRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `postId` | `path` | `post_id` | `string` | yes |
| `body` | `body` | — | `CreatePostCommentRequestBody` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `CreatePostCommentRequestBody` | `createPostCommentRequestBodySchema` | `src/models/create-post-comment-request-body.ts` |
| `CreatePostCommentResponseBody` | `createPostCommentResponseBodySchema` | `src/models/create-post-comment-response-body.ts` |
| `InvalidAuthHeaderErrorCode` | `invalidAuthHeaderErrorCodeSchema` | `src/models/invalid-auth-header-error-code.ts` |
| `PostsCommentsResponse` | `postsCommentsResponseSchema` | `src/models/unions/posts-comments-response.ts` |
| `PostsCommentsResponsePostComment` | `postsCommentsResponsePostCommentSchema` | `src/models/unions/posts-comments-response-post-comment.ts` |
| `PostsCommentsResponsePostCommentOneOf` | `postsCommentsResponsePostCommentOneOfSchema` | `src/models/unions/posts-comments-response-post-comment-one-of.ts` |
| `InternalServerErrorCode` | `internalServerErrorCodeSchema` | `src/models/internal-server-error-code.ts` |

### updateComment

- **Signature**: `updateComment(request: Activity.UpdateCommentRequest, options?: RequestOptions): ApiPromise<UpdatePostCommentResponseBody, Activity.UpdateCommentError>`
- **Wire**: `PUT /posts/{post_id}/comments/{comment_id}`
- **Auth**: `bearerAuth`
- **Request body**: `application/json` — the `body` field
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `UpdatePostCommentResponseBody`
- **Error**: `LogChimpError` with `kind: "api"`, an instance of `Activity.UpdateCommentError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"invalidAuthHeaderErrorCode"` [400] `InvalidAuthHeaderErrorCode` · `"postsCommentsResponse"` [401] `PostsCommentsResponse` · `"postsCommentsResponsePostComment"` [403] `PostsCommentsResponsePostComment` · `"postsCommentsResponse2"` [404] `PostsCommentsResponse` · `"internalServerErrorCode"` [500] `InternalServerErrorCode` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Activity.UpdateCommentRequest` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `postId` | `path` | `post_id` | `string` | yes |
| `commentId` | `path` | `comment_id` | `string` | yes |
| `body` | `body` | — | `UpdatePostCommentRequestBody` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `UpdatePostCommentRequestBody` | `updatePostCommentRequestBodySchema` | `src/models/update-post-comment-request-body.ts` |
| `UpdatePostCommentResponseBody` | `updatePostCommentResponseBodySchema` | `src/models/update-post-comment-response-body.ts` |
| `InvalidAuthHeaderErrorCode` | `invalidAuthHeaderErrorCodeSchema` | `src/models/invalid-auth-header-error-code.ts` |
| `PostsCommentsResponse` | `postsCommentsResponseSchema` | `src/models/unions/posts-comments-response.ts` |
| `PostsCommentsResponsePostComment` | `postsCommentsResponsePostCommentSchema` | `src/models/unions/posts-comments-response-post-comment.ts` |
| `InternalServerErrorCode` | `internalServerErrorCodeSchema` | `src/models/internal-server-error-code.ts` |

