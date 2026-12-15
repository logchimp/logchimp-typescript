export { LogchimpClient } from "./client.js";
export type { ClientOptions } from "./client-options.js";

/**
 * Hand-written backwards-compatible facade (not generated). Keeps the v0.0.2 default import and
 * method names working by forwarding to `LogchimpClient`.
 */
export { Logchimp as default, Logchimp } from "./legacy/index.js";
export type { LegacyClientOptions } from "./legacy/types.js";
export type {
  APIError,
  APIConnectionError,
  APIConnectionTimeoutError,
  APIUserAbortError,
  NotFoundError,
  ConflictError,
  RateLimitError,
  BadRequestError,
  AuthenticationError,
  InternalServerError,
  PermissionDeniedError,
  UnprocessableEntityError,
} from "./legacy/error.js";

export type { SecretProvider } from "./core/auth/credentials.js";

export { Auth } from "./resources/auth.js";
export { MeApi } from "./resources/me-api.js";
export { Users } from "./resources/users.js";
export { Customers } from "./resources/customers.js";
export { Posts } from "./resources/posts.js";
export { Activity } from "./resources/activity.js";
export { Boards } from "./resources/boards.js";
export { Roadmaps } from "./resources/roadmaps.js";
export { VotesApi } from "./resources/votes-api.js";

export { apiStatusSchema, type ApiStatus } from "./models/api-status.js";
export {
  accessDeniedErrorCodeSchema,
  type AccessDeniedErrorCode,
} from "./models/access-denied-error-code.js";
export {
  accountNameLengthErrorCodeSchema,
  type AccountNameLengthErrorCode,
} from "./models/account-name-length-error-code.js";
export {
  addVoteOnBehalfOfUserResponseBodySchema,
  type AddVoteOnBehalfOfUserResponseBody,
} from "./models/add-vote-on-behalf-of-user-response-body.js";
export {
  addVoteToPostRequestBodySchema,
  type AddVoteToPostRequestBody,
} from "./models/add-vote-to-post-request-body.js";
export {
  addVoteToPostResponseBodySchema,
  type AddVoteToPostResponseBody,
} from "./models/add-vote-to-post-response-body.js";
export { authLoginResponseSchema, type AuthLoginResponse } from "./models/unions/auth-login-response.js";
export {
  authLoginResponseUserSigninSchema,
  type AuthLoginResponseUserSignin,
} from "./models/unions/auth-login-response-user-signin.js";
export {
  authLoginResponseUserSigninOneOfSchema,
  type AuthLoginResponseUserSigninOneOf,
} from "./models/unions/auth-login-response-user-signin-one-of.js";
export { authMeResponseSchema, type AuthMeResponse } from "./models/unions/auth-me-response.js";
export {
  authMeResponseGetAuthUserInfoSchema,
  type AuthMeResponseGetAuthUserInfo,
} from "./models/unions/auth-me-response-get-auth-user-info.js";
export { authSignupResponseSchema, type AuthSignupResponse } from "./models/unions/auth-signup-response.js";
export {
  authSignupResponseUserSignupSchema,
  type AuthSignupResponseUserSignup,
} from "./models/unions/auth-signup-response-user-signup.js";
export {
  authSignupResponseUserSignupOneOfSchema,
  type AuthSignupResponseUserSignupOneOf,
} from "./models/unions/auth-signup-response-user-signup-one-of.js";
export { authMeResponseBodySchema, type AuthMeResponseBody } from "./models/auth-me-response-body.js";
export { authUserSchema, type AuthUser } from "./models/auth-user.js";
export {
  authorizationFailedErrorCodeSchema,
  type AuthorizationFailedErrorCode,
} from "./models/authorization-failed-error-code.js";
export {
  boardIdMissingErrorCodeSchema,
  type BoardIdMissingErrorCode,
} from "./models/board-id-missing-error-code.js";
export {
  boardIdOrUrlMissingErrorCodeSchema,
  type BoardIdOrUrlMissingErrorCode,
} from "./models/board-id-or-url-missing-error-code.js";
export { boardItemSchema, type BoardItem } from "./models/board-item.js";
export {
  boardNotFoundErrorCodeSchema,
  type BoardNotFoundErrorCode,
} from "./models/board-not-found-error-code.js";
export { boardPrivateSchema, type BoardPrivate } from "./models/board-private.js";
export {
  boardUrlMissingErrorCodeSchema,
  type BoardUrlMissingErrorCode,
} from "./models/board-url-missing-error-code.js";
export {
  boardsCheckNameResponseSchema,
  type BoardsCheckNameResponse,
} from "./models/unions/boards-check-name-response.js";
export {
  boardsCheckNameResponseCheckBoardNameSchema,
  type BoardsCheckNameResponseCheckBoardName,
} from "./models/unions/boards-check-name-response-check-board-name.js";
export {
  boardsCheckNameResponseCheckBoardNameOneOfSchema,
  type BoardsCheckNameResponseCheckBoardNameOneOf,
} from "./models/unions/boards-check-name-response-check-board-name-one-of.js";
export {
  boardsCheckSlugResponseSchema,
  type BoardsCheckSlugResponse,
} from "./models/unions/boards-check-slug-response.js";
export {
  boardsCheckSlugResponseCheckBoardSlugSchema,
  type BoardsCheckSlugResponseCheckBoardSlug,
} from "./models/unions/boards-check-slug-response-check-board-slug.js";
export {
  boardsCheckSlugResponseCheckBoardSlugOneOfSchema,
  type BoardsCheckSlugResponseCheckBoardSlugOneOf,
} from "./models/unions/boards-check-slug-response-check-board-slug-one-of.js";
export { boardsGetResponseSchema, type BoardsGetResponse } from "./models/unions/boards-get-response.js";
export {
  boardsGetResponseListBoardsSchema,
  type BoardsGetResponseListBoards,
} from "./models/unions/boards-get-response-list-boards.js";
export { boardsResponseSchema, type BoardsResponse } from "./models/unions/boards-response.js";
export {
  boardsResponseDeleteBoardSchema,
  type BoardsResponseDeleteBoard,
} from "./models/unions/boards-response-delete-board.js";
export {
  boardsResponseFilterPublicBoardsSchema,
  type BoardsResponseFilterPublicBoards,
} from "./models/unions/boards-response-filter-public-boards.js";
export {
  boardsResponseFilterPublicBoardsOneOfSchema,
  type BoardsResponseFilterPublicBoardsOneOf,
} from "./models/unions/boards-response-filter-public-boards-one-of.js";
export {
  boardsResponseGetBoardByUrlSchema,
  type BoardsResponseGetBoardByUrl,
} from "./models/unions/boards-response-get-board-by-url.js";
export {
  boardsSearchResponseSchema,
  type BoardsSearchResponse,
} from "./models/unions/boards-search-response.js";
export {
  boardsSearchResponseSearchBoardByNameSchema,
  type BoardsSearchResponseSearchBoardByName,
} from "./models/unions/boards-search-response-search-board-by-name.js";
export {
  boardsSearchResponseSearchBoardByNameOneOfSchema,
  type BoardsSearchResponseSearchBoardByNameOneOf,
} from "./models/unions/boards-search-response-search-board-by-name-one-of.js";
export {
  checkBoardNameRequestBodySchema,
  type CheckBoardNameRequestBody,
} from "./models/check-board-name-request-body.js";
export {
  checkBoardSlugRequestBodySchema,
  type CheckBoardSlugRequestBody,
} from "./models/check-board-slug-request-body.js";
export {
  checkBoardSlugResponseBodySchema,
  type CheckBoardSlugResponseBody,
} from "./models/check-board-slug-response-body.js";
export { commentItemSchema, type CommentItem } from "./models/comment-item.js";
export {
  commentNotFoundErrorCodeSchema,
  type CommentNotFoundErrorCode,
} from "./models/comment-not-found-error-code.js";
export {
  createBoardRequestBodySchema,
  type CreateBoardRequestBody,
} from "./models/create-board-request-body.js";
export {
  createBoardResponseBodySchema,
  type CreateBoardResponseBody,
} from "./models/create-board-response-body.js";
export {
  createPostCommentRequestBodySchema,
  type CreatePostCommentRequestBody,
} from "./models/create-post-comment-request-body.js";
export {
  createPostCommentResponseBodySchema,
  type CreatePostCommentResponseBody,
} from "./models/create-post-comment-response-body.js";
export {
  createPostRequestBodySchema,
  type CreatePostRequestBody,
} from "./models/create-post-request-body.js";
export {
  createPostResponseBodySchema,
  type CreatePostResponseBody,
} from "./models/create-post-response-body.js";
export {
  createRoadmapRequestBodySchema,
  type CreateRoadmapRequestBody,
} from "./models/create-roadmap-request-body.js";
export {
  createRoadmapResponseBodySchema,
  type CreateRoadmapResponseBody,
} from "./models/create-roadmap-response-body.js";
export { currentUserVoteSchema, type CurrentUserVote } from "./models/current-user-vote.js";
export { cursorPaginationMetaSchema, type CursorPaginationMeta } from "./models/cursor-pagination-meta.js";
export {
  cursorPaginationPageInfoSchema,
  type CursorPaginationPageInfo,
} from "./models/cursor-pagination-page-info.js";
export { customerItemInfoSchema, type CustomerItemInfo } from "./models/customer-item-info.js";
export { customersResponseSchema, type CustomersResponse } from "./models/unions/customers-response.js";
export {
  customersResponseGetCustomerByIdSchema,
  type CustomersResponseGetCustomerById,
} from "./models/unions/customers-response-get-customer-by-id.js";
export { dashboardPostSchema, type DashboardPost } from "./models/dashboard-post.js";
export {
  deleteBoardRequestBodySchema,
  type DeleteBoardRequestBody,
} from "./models/delete-board-request-body.js";
export {
  deletePostByIdRequestBodySchema,
  type DeletePostByIdRequestBody,
} from "./models/delete-post-by-id-request-body.js";
export {
  deleteRoadmapRequestBodySchema,
  type DeleteRoadmapRequestBody,
} from "./models/delete-roadmap-request-body.js";
export {
  emailDomainBlacklistedErrorCodeSchema,
  type EmailDomainBlacklistedErrorCode,
} from "./models/email-domain-blacklisted-error-code.js";
export {
  emailInvalidErrorCodeSchema,
  type EmailInvalidErrorCode,
} from "./models/email-invalid-error-code.js";
export {
  filterBoardResponseBodySchema,
  type FilterBoardResponseBody,
} from "./models/filter-board-response-body.js";
export {
  filterBoardResponseBodyBaseSchema,
  type FilterBoardResponseBodyBase,
} from "./models/filter-board-response-body-base.js";
export {
  filterBoardResponseBodyFilterPublicBoardsSchema,
  type FilterBoardResponseBodyFilterPublicBoards,
} from "./models/unions/filter-board-response-body-filter-public-boards.js";
export { FilterVisibilityEnum, filterVisibilityEnumSchema } from "./models/filter-visibility-enum.js";
export {
  getBoardByUrlResponseBodySchema,
  type GetBoardByUrlResponseBody,
} from "./models/get-board-by-url-response-body.js";
export {
  getBoardsResponseBodySchema,
  type GetBoardsResponseBody,
} from "./models/get-boards-response-body.js";
export {
  getCustomerByIdResponseBodySchema,
  type GetCustomerByIdResponseBody,
} from "./models/get-customer-by-id-response-body.js";
export {
  getFilterPostRequestBodySchema,
  type GetFilterPostRequestBody,
} from "./models/get-filter-post-request-body.js";
export {
  getFilterPostResponseBodySchema,
  type GetFilterPostResponseBody,
} from "./models/get-filter-post-response-body.js";
export {
  getFilterPostResponseBodyBaseSchema,
  type GetFilterPostResponseBodyBase,
} from "./models/get-filter-post-response-body-base.js";
export {
  getFilterPostResponseBodyFilterPostsSchema,
  type GetFilterPostResponseBodyFilterPosts,
} from "./models/unions/get-filter-post-response-body-filter-posts.js";
export {
  getFilterRoadmapsResponseBodySchema,
  type GetFilterRoadmapsResponseBody,
} from "./models/get-filter-roadmaps-response-body.js";
export {
  getPostActivityResponseBodySchema,
  type GetPostActivityResponseBody,
} from "./models/get-post-activity-response-body.js";
export {
  getPostBySlugRequestBodySchema,
  type GetPostBySlugRequestBody,
} from "./models/get-post-by-slug-request-body.js";
export {
  getPostBySlugResponseBodySchema,
  type GetPostBySlugResponseBody,
} from "./models/get-post-by-slug-response-body.js";
export {
  getPostVotesResponseBodySchema,
  type GetPostVotesResponseBody,
} from "./models/get-post-votes-response-body.js";
export {
  getRoadmapByUrlResponseBodySchema,
  type GetRoadmapByUrlResponseBody,
} from "./models/get-roadmap-by-url-response-body.js";
export {
  getUserProfileResponseBodySchema,
  type GetUserProfileResponseBody,
} from "./models/get-user-profile-response-body.js";
export { getUsersResponseBodySchema, type GetUsersResponseBody } from "./models/get-users-response-body.js";
export {
  getUsersResponseBodyBaseSchema,
  type GetUsersResponseBodyBase,
} from "./models/get-users-response-body-base.js";
export {
  getUsersResponseBodyFilterUsersSchema,
  type GetUsersResponseBodyFilterUsers,
} from "./models/unions/get-users-response-body-filter-users.js";
export {
  internalServerErrorCodeSchema,
  type InternalServerErrorCode,
} from "./models/internal-server-error-code.js";
export {
  internalServerErrorCodeErrorSchema,
  type InternalServerErrorCodeError,
} from "./models/internal-server-error-code-error.js";
export {
  invalidAuthHeaderErrorCodeSchema,
  type InvalidAuthHeaderErrorCode,
} from "./models/invalid-auth-header-error-code.js";
export {
  invalidAuthHeaderErrorCodeErrorSchema,
  type InvalidAuthHeaderErrorCodeError,
} from "./models/invalid-auth-header-error-code-error.js";
export {
  invalidAuthHeaderFormatErrorCodeSchema,
  type InvalidAuthHeaderFormatErrorCode,
} from "./models/invalid-auth-header-format-error-code.js";
export {
  invalidPasswordErrorCodeSchema,
  type InvalidPasswordErrorCode,
} from "./models/invalid-password-error-code.js";
export {
  invalidTokenErrorCodeSchema,
  type InvalidTokenErrorCode,
} from "./models/invalid-token-error-code.js";
export {
  invalidUserIdErrorCodeSchema,
  type InvalidUserIdErrorCode,
} from "./models/invalid-user-id-error-code.js";
export {
  labsDisabledErrorCodeSchema,
  type LabsDisabledErrorCode,
} from "./models/labs-disabled-error-code.js";
export {
  licenseGuardErrorCodeSchema,
  type LicenseGuardErrorCode,
} from "./models/license-guard-error-code.js";
export {
  licenseInsufficientTierErrorCodeSchema,
  type LicenseInsufficientTierErrorCode,
} from "./models/license-insufficient-tier-error-code.js";
export {
  licenseValidationFailedErrorCodeSchema,
  type LicenseValidationFailedErrorCode,
} from "./models/license-validation-failed-error-code.js";
export { loginRequestBodySchema, type LoginRequestBody } from "./models/login-request-body.js";
export { loginResponseBodySchema, type LoginResponseBody } from "./models/login-response-body.js";
export {
  mailConfigurationMissingErrorCodeSchema,
  type MailConfigurationMissingErrorCode,
} from "./models/mail-configuration-missing-error-code.js";
export { meSchema, type Me } from "./models/me.js";
export { meProfileSchema, type MeProfile } from "./models/me-profile.js";
export {
  missingPasswordErrorCodeSchema,
  type MissingPasswordErrorCode,
} from "./models/missing-password-error-code.js";
export {
  notEnoughPermissionErrorCodeSchema,
  type NotEnoughPermissionErrorCode,
} from "./models/not-enough-permission-error-code.js";
export {
  notEnoughPermissionErrorCodeErrorSchema,
  type NotEnoughPermissionErrorCodeError,
} from "./models/not-enough-permission-error-code-error.js";
export { Permission, permissionSchema } from "./models/permission.js";
export { postSchema, type Post } from "./models/post.js";
export { postActivityItemSchema, type PostActivityItem } from "./models/post-activity-item.js";
export {
  PostActivityVisibilityEnum,
  postActivityVisibilityEnumSchema,
} from "./models/post-activity-visibility-enum.js";
export {
  postNotFoundErrorCodeSchema,
  type PostNotFoundErrorCode,
} from "./models/post-not-found-error-code.js";
export {
  postNotFoundErrorCodeErrorSchema,
  type PostNotFoundErrorCodeError,
} from "./models/post-not-found-error-code-error.js";
export { postVoteSchema, type PostVote } from "./models/post-vote.js";
export { postWithSlugIdSchema, type PostWithSlugId } from "./models/post-with-slug-id.js";
export {
  postsActivityResponseSchema,
  type PostsActivityResponse,
} from "./models/unions/posts-activity-response.js";
export {
  postsCommentsResponseSchema,
  type PostsCommentsResponse,
} from "./models/unions/posts-comments-response.js";
export {
  postsCommentsResponsePostCommentSchema,
  type PostsCommentsResponsePostComment,
} from "./models/unions/posts-comments-response-post-comment.js";
export {
  postsCommentsResponsePostCommentOneOfSchema,
  type PostsCommentsResponsePostCommentOneOf,
} from "./models/unions/posts-comments-response-post-comment-one-of.js";
export { postsGetResponseSchema, type PostsGetResponse } from "./models/posts-get-response.js";
export {
  postsGetResponseFilterPostsSchema,
  type PostsGetResponseFilterPosts,
} from "./models/posts-get-response-filter-posts.js";
export {
  postsGetResponseFilterPostsOneOfSchema,
  type PostsGetResponseFilterPostsOneOf,
} from "./models/unions/posts-get-response-filter-posts-one-of.js";
export {
  postsGetResponseFilterPostsOneOfFilterPostsSchema,
  type PostsGetResponseFilterPostsOneOfFilterPosts,
} from "./models/unions/posts-get-response-filter-posts-one-of-filter-posts.js";
export {
  postsGetResponseFilterPostsVariantFrsmrySchema,
  type PostsGetResponseFilterPostsVariantFrsmry,
} from "./models/posts-get-response-filter-posts-variant-frsmry.js";
export { postsResponseSchema, type PostsResponse } from "./models/unions/posts-response.js";
export {
  postsResponseUpdatePostSchema,
  type PostsResponseUpdatePost,
} from "./models/unions/posts-response-update-post.js";
export { postsSlugResponseSchema, type PostsSlugResponse } from "./models/unions/posts-slug-response.js";
export { postsVotesResponseSchema, type PostsVotesResponse } from "./models/unions/posts-votes-response.js";
export {
  postsVotesResponseAddVoteOnBehalfOfUserSchema,
  type PostsVotesResponseAddVoteOnBehalfOfUser,
} from "./models/unions/posts-votes-response-add-vote-on-behalf-of-user.js";
export {
  postsVotesResponseAddVoteOnBehalfOfUserOneOfSchema,
  type PostsVotesResponseAddVoteOnBehalfOfUserOneOf,
} from "./models/unions/posts-votes-response-add-vote-on-behalf-of-user-one-of.js";
export {
  postsVotesResponseAddVoteOnBehalfOfUserOneOfOfUserNotFoundErrorCodeOrPostNotFoundErrorCodeSchema,
  type PostsVotesResponseAddVoteOnBehalfOfUserOneOfOfUserNotFoundErrorCodeOrPostNotFoundErrorCode,
} from "./models/unions/posts-votes-response-add-vote-on-behalf-of-user-one-of-of-user-not-found-error-code-or-post-not-found-error-code.js";
export {
  premiumFeatureRequiredErrorCodeSchema,
  type PremiumFeatureRequiredErrorCode,
} from "./models/premium-feature-required-error-code.js";
export { publicUserInfoSchema, type PublicUserInfo } from "./models/public-user-info.js";
export {
  removeVoteRequestBodySchema,
  type RemoveVoteRequestBody,
} from "./models/remove-vote-request-body.js";
export {
  removeVoteResponseBodySchema,
  type RemoveVoteResponseBody,
} from "./models/remove-vote-response-body.js";
export { roadmapSchema, type Roadmap } from "./models/roadmap.js";
export {
  roadmapIdOrUrlMissingErrorCodeSchema,
  type RoadmapIdOrUrlMissingErrorCode,
} from "./models/roadmap-id-or-url-missing-error-code.js";
export { roadmapItemSchema, type RoadmapItem } from "./models/roadmap-item.js";
export {
  roadmapNotFoundErrorCodeSchema,
  type RoadmapNotFoundErrorCode,
} from "./models/roadmap-not-found-error-code.js";
export { roadmapPrivateSchema, type RoadmapPrivate } from "./models/roadmap-private.js";
export { roadmaps400ErrorSchema, type Roadmaps400Error } from "./models/roadmaps400-error.js";
export {
  roadmaps400ErrorFilterRoadmapsSchema,
  type Roadmaps400ErrorFilterRoadmaps,
} from "./models/roadmaps400-error-filter-roadmaps.js";
export { roadmapsResponseSchema, type RoadmapsResponse } from "./models/unions/roadmaps-response.js";
export {
  roadmapsResponseCreateRoadmapSchema,
  type RoadmapsResponseCreateRoadmap,
} from "./models/unions/roadmaps-response-create-roadmap.js";
export {
  roadmapsResponseCreateRoadmapOneOfSchema,
  type RoadmapsResponseCreateRoadmapOneOf,
} from "./models/unions/roadmaps-response-create-roadmap-one-of.js";
export {
  roadmapsResponseCreateRoadmapOneOfOfInternalServerErrorCodeOrLicenseGuardErrorCodeSchema,
  type RoadmapsResponseCreateRoadmapOneOfOfInternalServerErrorCodeOrLicenseGuardErrorCode,
} from "./models/unions/roadmaps-response-create-roadmap-one-of-of-internal-server-error-code-or-license-guard-error-code.js";
export {
  searchBoardResponseBodySchema,
  type SearchBoardResponseBody,
} from "./models/search-board-response-body.js";
export {
  searchRoadmapResponseBodySchema,
  type SearchRoadmapResponseBody,
} from "./models/search-roadmap-response-body.js";
export {
  signupNotAllowedErrorCodeSchema,
  type SignupNotAllowedErrorCode,
} from "./models/signup-not-allowed-error-code.js";
export { signupResponseBodySchema, type SignupResponseBody } from "./models/signup-response-body.js";
export { SortTypeEnum, sortTypeEnumSchema } from "./models/sort-type-enum.js";
export {
  SortTypeEnumVariantGbnowg,
  sortTypeEnumVariantGbnowgSchema,
} from "./models/sort-type-enum-variant-gbnowg.js";
export {
  SortTypeEnumFilterUsers,
  sortTypeEnumFilterUsersSchema,
} from "./models/sort-type-enum-filter-users.js";
export { Type, typeSchema } from "./models/type.js";
export {
  updateBoardRequestBodySchema,
  type UpdateBoardRequestBody,
} from "./models/update-board-request-body.js";
export {
  updateBoardResponseBodySchema,
  type UpdateBoardResponseBody,
} from "./models/update-board-response-body.js";
export {
  updatePostCommentRequestBodySchema,
  type UpdatePostCommentRequestBody,
} from "./models/update-post-comment-request-body.js";
export {
  updatePostCommentResponseBodySchema,
  type UpdatePostCommentResponseBody,
} from "./models/update-post-comment-response-body.js";
export {
  updatePostEeRequestBodySchema,
  type UpdatePostEeRequestBody,
} from "./models/update-post-ee-request-body.js";
export {
  updatePostResponseBodySchema,
  type UpdatePostResponseBody,
} from "./models/update-post-response-body.js";
export {
  updateRoadmapRequestBodySchema,
  type UpdateRoadmapRequestBody,
} from "./models/update-roadmap-request-body.js";
export {
  updateRoadmapResponseBodySchema,
  type UpdateRoadmapResponseBody,
} from "./models/update-roadmap-response-body.js";
export {
  updateUserProfileRequestBodySchema,
  type UpdateUserProfileRequestBody,
} from "./models/update-user-profile-request-body.js";
export {
  updateUserProfileResponseBodySchema,
  type UpdateUserProfileResponseBody,
} from "./models/update-user-profile-response-body.js";
export { userBlockedErrorCodeSchema, type UserBlockedErrorCode } from "./models/user-blocked-error-code.js";
export { userItemSchema, type UserItem } from "./models/user-item.js";
export { userItemRoleSchema, type UserItemRole } from "./models/user-item-role.js";
export {
  userNotFoundErrorCodeSchema,
  type UserNotFoundErrorCode,
} from "./models/user-not-found-error-code.js";
export {
  userNotFoundErrorCodeErrorSchema,
  type UserNotFoundErrorCodeError,
} from "./models/user-not-found-error-code-error.js";
export { userVoteSchema, type UserVote } from "./models/user-vote.js";
export { userVoteV2Schema, type UserVoteV2 } from "./models/user-vote-v2.js";
export {
  usersProfileResponseSchema,
  type UsersProfileResponse,
} from "./models/unions/users-profile-response.js";
export {
  usersProfileResponseGetUserProfileSchema,
  type UsersProfileResponseGetUserProfile,
} from "./models/unions/users-profile-response-get-user-profile.js";
export { usersResponseSchema, type UsersResponse } from "./models/unions/users-response.js";
export { voteExistsErrorCodeSchema, type VoteExistsErrorCode } from "./models/vote-exists-error-code.js";
export {
  voteExistsErrorCodeErrorSchema,
  type VoteExistsErrorCodeError,
} from "./models/vote-exists-error-code-error.js";
export {
  voteNotFoundErrorCodeSchema,
  type VoteNotFoundErrorCode,
} from "./models/vote-not-found-error-code.js";
export { votesSchema, type Votes } from "./models/votes.js";
export { votesResponseSchema, type VotesResponse } from "./models/unions/votes-response.js";
export {
  votesResponseAddVoteToPostSchema,
  type VotesResponseAddVoteToPost,
} from "./models/unions/votes-response-add-vote-to-post.js";
export { Protocol, protocolSchema } from "./models/protocol.js";

export {
  CoreError as LogchimpError,
  ResponseError,
  DecodeError,
  EncodeError,
  ConnectionError,
  TimeoutError,
  AuthError,
  PaginationError,
  ConfigurationError,
} from "./core/errors.js";
export { ApiError } from "./core/api-error.js";
export { SchemaError } from "./core/validation/schema-error.js";
export {
  defaultLoggingOptions,
  type LoggingOptions,
  type RequestLoggingOptions,
  type Logger,
  type LogDetails,
  type HttpRequestDetails,
  type RequestHeadersDetails,
  type RequestBodyDetails,
  type HttpResponseDetails,
  type ResponseHeadersDetails,
  type HttpRetryingDetails,
  type HttpFailedDetails,
  type LogLevel,
} from "./core/logging.js";
export type { ApiPromise, ApiResult } from "./core/api-promise.js";
export type { Pageable, PageableApiResult } from "./core/pagination/pageable.js";
export type { HttpMethod, RequestOptions } from "./core/api-request.js";
export type { RetryOptions, RequestRetryOptions, RetryAttempt, RetryReason } from "./core/retry.js";
export type { HookOptions, BeforeRequestHook, AfterResponseHook, HookContext } from "./core/hooks.js";
export type { BinaryContent, BinaryData, BinaryErrorContent, FileData, FileInput } from "./core/binary.js";
export type { ErrorKind } from "./core/errors.js";
export type { Declared, Undeclared } from "./core/api-error.js";
export type { Schema, EnumSchema, Encoded, ValidationResult, JsonValue } from "./core/validation/schema.js";
