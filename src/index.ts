export { LogChimpClient } from "./client.js";
export type { ClientOptions } from "./client-options.js";

export type { SecretProvider } from "./core/auth/credentials.js";

export { Auth } from "./resources/auth.js";
export { MeApi } from "./resources/me-api.js";
export { Users } from "./resources/users.js";
export { Customers } from "./resources/customers.js";
export { Posts } from "./resources/posts.js";
export { Activity } from "./resources/activity.js";
export { Boards } from "./resources/boards.js";
export { Roadmaps } from "./resources/roadmaps.js";
export { Roles } from "./resources/roles.js";
export { Settings } from "./resources/settings.js";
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
export {
  assignRoleToUserResponseBodySchema,
  type AssignRoleToUserResponseBody,
} from "./models/unions/assign-role-to-user-response-body.js";
export {
  assignRoleToUserResponseBodyErrorSchema,
  type AssignRoleToUserResponseBodyError,
} from "./models/assign-role-to-user-response-body-error.js";
export {
  assignRoleToUserResponseBodySuccessSchema,
  type AssignRoleToUserResponseBodySuccess,
} from "./models/assign-role-to-user-response-body-success.js";
export {
  authEmailValidateResponseSchema,
  type AuthEmailValidateResponse,
} from "./models/unions/auth-email-validate-response.js";
export {
  authEmailValidateResponseValidateEmailVerificationTokenSchema,
  type AuthEmailValidateResponseValidateEmailVerificationToken,
} from "./models/unions/auth-email-validate-response-validate-email-verification-token.js";
export {
  authEmailVerifyResponseSchema,
  type AuthEmailVerifyResponse,
} from "./models/unions/auth-email-verify-response.js";
export {
  authEmailVerifyResponseSendVerificationEmailSchema,
  type AuthEmailVerifyResponseSendVerificationEmail,
} from "./models/unions/auth-email-verify-response-send-verification-email.js";
export {
  authEmailVerifyResponseSendVerificationEmailOneOfSchema,
  type AuthEmailVerifyResponseSendVerificationEmailOneOf,
} from "./models/unions/auth-email-verify-response-send-verification-email-one-of.js";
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
export {
  authOidcCallbackResponseSchema,
  type AuthOidcCallbackResponse,
} from "./models/unions/auth-oidc-callback-response.js";
export {
  authOidcCallbackResponseOidcCallbackSchema,
  type AuthOidcCallbackResponseOidcCallback,
} from "./models/unions/auth-oidc-callback-response-oidc-callback.js";
export {
  authPasswordResetResponseSchema,
  type AuthPasswordResetResponse,
} from "./models/unions/auth-password-reset-response.js";
export {
  authPasswordResetResponseSendPasswordResetEmailSchema,
  type AuthPasswordResetResponseSendPasswordResetEmail,
} from "./models/unions/auth-password-reset-response-send-password-reset-email.js";
export {
  authPasswordSetResponseSchema,
  type AuthPasswordSetResponse,
} from "./models/unions/auth-password-set-response.js";
export {
  authPasswordSetResponseSetNewPasswordSchema,
  type AuthPasswordSetResponseSetNewPassword,
} from "./models/unions/auth-password-set-response-set-new-password.js";
export {
  authPasswordSetResponseSetNewPasswordOneOfSchema,
  type AuthPasswordSetResponseSetNewPasswordOneOf,
} from "./models/unions/auth-password-set-response-set-new-password-one-of.js";
export {
  authPasswordValidateTokenResponseSchema,
  type AuthPasswordValidateTokenResponse,
} from "./models/unions/auth-password-validate-token-response.js";
export { authSetupResponseSchema, type AuthSetupResponse } from "./models/unions/auth-setup-response.js";
export {
  authSetupResponseSiteSetupSchema,
  type AuthSetupResponseSiteSetup,
} from "./models/unions/auth-setup-response-site-setup.js";
export {
  authSetupResponseSiteSetupOneOfSchema,
  type AuthSetupResponseSiteSetupOneOf,
} from "./models/unions/auth-setup-response-site-setup-one-of.js";
export { authSignupResponseSchema, type AuthSignupResponse } from "./models/unions/auth-signup-response.js";
export {
  authSignupResponseUserSignupSchema,
  type AuthSignupResponseUserSignup,
} from "./models/unions/auth-signup-response-user-signup.js";
export {
  authSignupResponseUserSignupOneOfSchema,
  type AuthSignupResponseUserSignupOneOf,
} from "./models/unions/auth-signup-response-user-signup-one-of.js";
export {
  authEmailVerifyResponseBodySchema,
  type AuthEmailVerifyResponseBody,
} from "./models/auth-email-verify-response-body.js";
export { authMeResponseBodySchema, type AuthMeResponseBody } from "./models/auth-me-response-body.js";
export { authUserSchema, type AuthUser } from "./models/auth-user.js";
export {
  authorizationFailedErrorCodeSchema,
  type AuthorizationFailedErrorCode,
} from "./models/authorization-failed-error-code.js";
export { boardDetailSchema, type BoardDetail } from "./models/board-detail.js";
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
export {
  checkLicenseControllerResponseBodySchema,
  type CheckLicenseControllerResponseBody,
} from "./models/check-license-controller-response-body.js";
export {
  checkUserDashboardAccessResponseBodySchema,
  type CheckUserDashboardAccessResponseBody,
} from "./models/check-user-dashboard-access-response-body.js";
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
  createPostEeRequestBodySchema,
  type CreatePostEeRequestBody,
} from "./models/create-post-ee-request-body.js";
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
export {
  createRoleResponseBodySchema,
  type CreateRoleResponseBody,
} from "./models/create-role-response-body.js";
export {
  createSiteSetupRequestBodySchema,
  type CreateSiteSetupRequestBody,
} from "./models/create-site-setup-request-body.js";
export {
  createSiteSetupResponseBodySchema,
  type CreateSiteSetupResponseBody,
} from "./models/create-site-setup-response-body.js";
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
  emailVerifiedErrorCodeSchema,
  type EmailVerifiedErrorCode,
} from "./models/email-verified-error-code.js";
export {
  emailVerifiedErrorCodeErrorSchema,
  type EmailVerifiedErrorCodeError,
} from "./models/email-verified-error-code-error.js";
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
  genericApiErrorResponseBodySchema,
  type GenericApiErrorResponseBody,
} from "./models/generic-api-error-response-body.js";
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
  getFilterRolesResponseBodySchema,
  type GetFilterRolesResponseBody,
} from "./models/get-filter-roles-response-body.js";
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
  getRoleByIdResponseBodySchema,
  type GetRoleByIdResponseBody,
} from "./models/get-role-by-id-response-body.js";
export {
  getSiteSettingsLabsResponseBodySchema,
  type GetSiteSettingsLabsResponseBody,
} from "./models/get-site-settings-labs-response-body.js";
export {
  getSiteSettingsResponseBodySchema,
  type GetSiteSettingsResponseBody,
} from "./models/get-site-settings-response-body.js";
export {
  getSiteSetupResponseBodySchema,
  type GetSiteSetupResponseBody,
} from "./models/get-site-setup-response-body.js";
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
export { internalSiteSettingsSchema, type InternalSiteSettings } from "./models/internal-site-settings.js";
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
  invalidEmailDomainErrorCodeSchema,
  type InvalidEmailDomainErrorCode,
} from "./models/invalid-email-domain-error-code.js";
export {
  invalidPasswordErrorCodeSchema,
  type InvalidPasswordErrorCode,
} from "./models/invalid-password-error-code.js";
export {
  invalidRoleIdErrorCodeSchema,
  type InvalidRoleIdErrorCode,
} from "./models/invalid-role-id-error-code.js";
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
export {
  licenseValidationFailedErrorCodeErrorSchema,
  type LicenseValidationFailedErrorCodeError,
} from "./models/license-validation-failed-error-code-error.js";
export { loginRequestBodySchema, type LoginRequestBody } from "./models/login-request-body.js";
export { loginResponseBodySchema, type LoginResponseBody } from "./models/login-response-body.js";
export {
  mailConfigurationMissingErrorCodeSchema,
  type MailConfigurationMissingErrorCode,
} from "./models/mail-configuration-missing-error-code.js";
export {
  mailConfigurationMissingErrorCodeErrorSchema,
  type MailConfigurationMissingErrorCodeError,
} from "./models/mail-configuration-missing-error-code-error.js";
export { meSchema, type Me } from "./models/me.js";
export {
  mePermissionsResponseBodySchema,
  type MePermissionsResponseBody,
} from "./models/me-permissions-response-body.js";
export { meProfileSchema, type MeProfile } from "./models/me-profile.js";
export {
  missingPasswordErrorCodeSchema,
  type MissingPasswordErrorCode,
} from "./models/missing-password-error-code.js";
export {
  missingTokenErrorCodeSchema,
  type MissingTokenErrorCode,
} from "./models/missing-token-error-code.js";
export {
  notEnoughPermissionErrorCodeSchema,
  type NotEnoughPermissionErrorCode,
} from "./models/not-enough-permission-error-code.js";
export {
  notEnoughPermissionErrorCodeErrorSchema,
  type NotEnoughPermissionErrorCodeError,
} from "./models/not-enough-permission-error-code-error.js";
export { Permission, permissionSchema } from "./models/permission.js";
export { PermissionAction, permissionActionSchema } from "./models/permission-action.js";
export { PermissionEntities, permissionEntitiesSchema } from "./models/permission-entities.js";
export { PermissionScope, permissionScopeSchema } from "./models/permission-scope.js";
export { postSchema, type Post } from "./models/post.js";
export { postActivityItemSchema, type PostActivityItem } from "./models/post-activity-item.js";
export { PostActivityTypeEnum, postActivityTypeEnumSchema } from "./models/post-activity-type-enum.js";
export {
  PostActivityVisibilityEnum,
  postActivityVisibilityEnumSchema,
} from "./models/post-activity-visibility-enum.js";
export { postInfoSchema, type PostInfo } from "./models/post-info.js";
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
export { publicSiteSettingsSchema, type PublicSiteSettings } from "./models/public-site-settings.js";
export { publicUserInfoSchema, type PublicUserInfo } from "./models/public-user-info.js";
export {
  removeVoteRequestBodySchema,
  type RemoveVoteRequestBody,
} from "./models/remove-vote-request-body.js";
export {
  removeVoteResponseBodySchema,
  type RemoveVoteResponseBody,
} from "./models/remove-vote-response-body.js";
export { resetSchema, type Reset } from "./models/reset.js";
export { resetWithSuccessSchema, type ResetWithSuccess } from "./models/reset-with-success.js";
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
  roadmapsSortResponseSchema,
  type RoadmapsSortResponse,
} from "./models/unions/roadmaps-sort-response.js";
export {
  roadmapsSortResponseSortRoadmapSchema,
  type RoadmapsSortResponseSortRoadmap,
} from "./models/unions/roadmaps-sort-response-sort-roadmap.js";
export {
  roadmapsSortResponseSortRoadmapOneOfSchema,
  type RoadmapsSortResponseSortRoadmapOneOf,
} from "./models/unions/roadmaps-sort-response-sort-roadmap-one-of.js";
export { roleSchema, type Role } from "./models/role.js";
export { roleItemSchema, type RoleItem } from "./models/role-item.js";
export {
  roleNotFoundErrorCodeSchema,
  type RoleNotFoundErrorCode,
} from "./models/role-not-found-error-code.js";
export { rolesResponseSchema, type RolesResponse } from "./models/unions/roles-response.js";
export {
  rolesResponseFilterRolesSchema,
  type RolesResponseFilterRoles,
} from "./models/unions/roles-response-filter-roles.js";
export {
  rolesResponseFilterRolesOneOfSchema,
  type RolesResponseFilterRolesOneOf,
} from "./models/unions/roles-response-filter-roles-one-of.js";
export { rolesUsersResponseSchema, type RolesUsersResponse } from "./models/unions/roles-users-response.js";
export {
  rolesUsersResponseAssignRoleToUserSchema,
  type RolesUsersResponseAssignRoleToUser,
} from "./models/unions/roles-users-response-assign-role-to-user.js";
export {
  rolesUsersResponseAssignRoleToUserOneOfSchema,
  type RolesUsersResponseAssignRoleToUserOneOf,
} from "./models/unions/roles-users-response-assign-role-to-user-one-of.js";
export {
  searchBoardResponseBodySchema,
  type SearchBoardResponseBody,
} from "./models/search-board-response-body.js";
export {
  searchRoadmapResponseBodySchema,
  type SearchRoadmapResponseBody,
} from "./models/search-roadmap-response-body.js";
export {
  sendPasswordResetEmailRequestBodySchema,
  type SendPasswordResetEmailRequestBody,
} from "./models/send-password-reset-email-request-body.js";
export {
  sendPasswordResetEmailResponseBodySchema,
  type SendPasswordResetEmailResponseBody,
} from "./models/send-password-reset-email-response-body.js";
export {
  setNewPasswordRequestBodySchema,
  type SetNewPasswordRequestBody,
} from "./models/set-new-password-request-body.js";
export {
  setNewPasswordResponseBodySchema,
  type SetNewPasswordResponseBody,
} from "./models/set-new-password-response-body.js";
export {
  settingsLabsResponseSchema,
  type SettingsLabsResponse,
} from "./models/unions/settings-labs-response.js";
export {
  settingsLabsResponseUpdateLabsSettingsSchema,
  type SettingsLabsResponseUpdateLabsSettings,
} from "./models/unions/settings-labs-response-update-labs-settings.js";
export {
  settingsSiteResponseSchema,
  type SettingsSiteResponse,
} from "./models/unions/settings-site-response.js";
export {
  settingsSiteResponseUpdateSiteSettingsSchema,
  type SettingsSiteResponseUpdateSiteSettings,
} from "./models/unions/settings-site-response-update-site-settings.js";
export {
  signupNotAllowedErrorCodeSchema,
  type SignupNotAllowedErrorCode,
} from "./models/signup-not-allowed-error-code.js";
export { signupResponseBodySchema, type SignupResponseBody } from "./models/signup-response-body.js";
export { siteSettingsSchema, type SiteSettings } from "./models/site-settings.js";
export { siteSettingsLabsSchema, type SiteSettingsLabs } from "./models/site-settings-labs.js";
export {
  siteSetupCompletedErrorCodeSchema,
  type SiteSetupCompletedErrorCode,
} from "./models/site-setup-completed-error-code.js";
export {
  sortRoadmapEntityItemSchema,
  type SortRoadmapEntityItem,
} from "./models/sort-roadmap-entity-item.js";
export {
  sortRoadmapRequestBodySchema,
  type SortRoadmapRequestBody,
} from "./models/sort-roadmap-request-body.js";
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
  updatePostRequestBodySchema,
  type UpdatePostRequestBody,
} from "./models/update-post-request-body.js";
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
  updateRoleRequestBodySchema,
  type UpdateRoleRequestBody,
} from "./models/update-role-request-body.js";
export {
  updateRoleResponseBodySchema,
  type UpdateRoleResponseBody,
} from "./models/update-role-response-body.js";
export {
  updateSiteSettingsLabsRequestBodySchema,
  type UpdateSiteSettingsLabsRequestBody,
} from "./models/update-site-settings-labs-request-body.js";
export {
  updateSiteSettingsLabsResponseBodySchema,
  type UpdateSiteSettingsLabsResponseBody,
} from "./models/update-site-settings-labs-response-body.js";
export {
  updateSiteSettingsRequestBodySchema,
  type UpdateSiteSettingsRequestBody,
} from "./models/update-site-settings-request-body.js";
export {
  updateSiteSettingsResponseBodySchema,
  type UpdateSiteSettingsResponseBody,
} from "./models/update-site-settings-response-body.js";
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
  usersDashboardResponseSchema,
  type UsersDashboardResponse,
} from "./models/unions/users-dashboard-response.js";
export {
  usersPermissionsResponseSchema,
  type UsersPermissionsResponse,
} from "./models/unions/users-permissions-response.js";
export {
  usersPermissionsResponseGetUserPermissionsSchema,
  type UsersPermissionsResponseGetUserPermissions,
} from "./models/unions/users-permissions-response-get-user-permissions.js";
export {
  usersProfileResponseSchema,
  type UsersProfileResponse,
} from "./models/unions/users-profile-response.js";
export {
  usersProfileResponseGetUserProfileSchema,
  type UsersProfileResponseGetUserProfile,
} from "./models/unions/users-profile-response-get-user-profile.js";
export { usersResponseSchema, type UsersResponse } from "./models/unions/users-response.js";
export {
  validateEmailVerificationTokenRequestBodySchema,
  type ValidateEmailVerificationTokenRequestBody,
} from "./models/validate-email-verification-token-request-body.js";
export {
  validateEmailVerificationTokenResponseBodySchema,
  type ValidateEmailVerificationTokenResponseBody,
} from "./models/validate-email-verification-token-response-body.js";
export {
  validatePasswordResetTokenRequestBodySchema,
  type ValidatePasswordResetTokenRequestBody,
} from "./models/validate-password-reset-token-request-body.js";
export {
  validatePasswordResetTokenResponseBodySchema,
  type ValidatePasswordResetTokenResponseBody,
} from "./models/validate-password-reset-token-response-body.js";
export { verifySchema, type Verify } from "./models/verify.js";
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
  CoreError as LogChimpError,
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
