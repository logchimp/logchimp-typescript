import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import { orAnonymous } from "../core/auth/schemes.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  addVoteOnBehalfOfUserResponseBodySchema,
  type AddVoteOnBehalfOfUserResponseBody,
} from "../models/add-vote-on-behalf-of-user-response-body.js";
import {
  createPostRequestBodySchema,
  type CreatePostRequestBody,
} from "../models/create-post-request-body.js";
import {
  createPostResponseBodySchema,
  type CreatePostResponseBody,
} from "../models/create-post-response-body.js";
import {
  deletePostByIdRequestBodySchema,
  type DeletePostByIdRequestBody,
} from "../models/delete-post-by-id-request-body.js";
import {
  getFilterPostRequestBodySchema,
  type GetFilterPostRequestBody,
} from "../models/get-filter-post-request-body.js";
import {
  getPostBySlugRequestBodySchema,
  type GetPostBySlugRequestBody,
} from "../models/get-post-by-slug-request-body.js";
import {
  getPostBySlugResponseBodySchema,
  type GetPostBySlugResponseBody,
} from "../models/get-post-by-slug-response-body.js";
import {
  getPostVotesResponseBodySchema,
  type GetPostVotesResponseBody,
} from "../models/get-post-votes-response-body.js";
import {
  internalServerErrorCodeSchema,
  type InternalServerErrorCode,
} from "../models/internal-server-error-code.js";
import {
  invalidAuthHeaderErrorCodeSchema,
  type InvalidAuthHeaderErrorCode,
} from "../models/invalid-auth-header-error-code.js";
import {
  postNotFoundErrorCodeSchema,
  type PostNotFoundErrorCode,
} from "../models/post-not-found-error-code.js";
import { sortTypeEnumSchema, type SortTypeEnum } from "../models/sort-type-enum.js";
import {
  getFilterPostResponseBodyFilterPostsSchema,
  type GetFilterPostResponseBodyFilterPosts,
} from "../models/unions/get-filter-post-response-body-filter-posts.js";
import {
  postsGetResponseFilterPostsOneOfFilterPostsSchema,
  type PostsGetResponseFilterPostsOneOfFilterPosts,
} from "../models/unions/posts-get-response-filter-posts-one-of-filter-posts.js";
import {
  postsGetResponseFilterPostsOneOfSchema,
  type PostsGetResponseFilterPostsOneOf,
} from "../models/unions/posts-get-response-filter-posts-one-of.js";
import {
  postsResponseUpdatePostSchema,
  type PostsResponseUpdatePost,
} from "../models/unions/posts-response-update-post.js";
import { postsResponseSchema, type PostsResponse } from "../models/unions/posts-response.js";
import { postsSlugResponseSchema, type PostsSlugResponse } from "../models/unions/posts-slug-response.js";
import {
  postsVotesResponseAddVoteOnBehalfOfUserOneOfOfUserNotFoundErrorCodeOrPostNotFoundErrorCodeSchema,
  type PostsVotesResponseAddVoteOnBehalfOfUserOneOfOfUserNotFoundErrorCodeOrPostNotFoundErrorCode,
} from "../models/unions/posts-votes-response-add-vote-on-behalf-of-user-one-of-of-user-not-found-error-code-or-post-not-found-error-code.js";
import {
  postsVotesResponseAddVoteOnBehalfOfUserOneOfSchema,
  type PostsVotesResponseAddVoteOnBehalfOfUserOneOf,
} from "../models/unions/posts-votes-response-add-vote-on-behalf-of-user-one-of.js";
import {
  postsVotesResponseAddVoteOnBehalfOfUserSchema,
  type PostsVotesResponseAddVoteOnBehalfOfUser,
} from "../models/unions/posts-votes-response-add-vote-on-behalf-of-user.js";
import { postsVotesResponseSchema, type PostsVotesResponse } from "../models/unions/posts-votes-response.js";
import {
  updatePostEeRequestBodySchema,
  type UpdatePostEeRequestBody,
} from "../models/update-post-ee-request-body.js";
import {
  updatePostResponseBodySchema,
  type UpdatePostResponseBody,
} from "../models/update-post-response-body.js";
import {
  userNotFoundErrorCodeSchema,
  type UserNotFoundErrorCode,
} from "../models/user-not-found-error-code.js";
import type { Servers } from "../servers.js";

/**
 * Endpoints related to posts
 */
export class Posts {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Add vote on behalf of user to a post
   *
   * @remarks
   * Add vote on behalf of user to a post
   *
   * @returns OK
   *
   * @throws {@link Posts.AddVoteOnBehalfOfUserError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link LogChimpError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  addVoteOnBehalfOfUser(
    request: Posts.AddVoteOnBehalfOfUserRequest,
    options?: RequestOptions,
  ): ApiPromise<AddVoteOnBehalfOfUserResponseBody, Posts.AddVoteOnBehalfOfUserError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/posts/{post_id}/votes/{user_id}"),
        auth: this.#auth.bearerAuth,
        pathParams: [
          { name: "post_id", value: request.postId, schema: s.string() },
          { name: "user_id", value: request.userId, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: addVoteOnBehalfOfUserResponseBodySchema },
        errorFactory: Posts.AddVoteOnBehalfOfUserError,
      },
      options,
    );
  }

  /**
   * Create post
   *
   * @remarks
   * Create a new post
   *
   * @throws {@link Posts.CreatePostError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link LogChimpError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  createPost(
    request: Posts.CreatePostRequest = {},
    options?: RequestOptions,
  ): ApiPromise<CreatePostResponseBody, Posts.CreatePostError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/posts"),
        auth: this.#auth.bearerAuth,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => createPostRequestBodySchema)),
        },
      },
      {
        success: { kind: "json", schema: createPostResponseBodySchema },
        errorFactory: Posts.CreatePostError,
      },
      options,
    );
  }

  /**
   * Delete post
   *
   * @remarks
   * Delete a posts
   *
   * @returns Post deletion request accepted.
   *
   * @throws {@link Posts.DeletePostError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link LogChimpError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deletePost(
    request: Posts.DeletePostRequest = {},
    options?: RequestOptions,
  ): ApiPromise<undefined, Posts.DeletePostError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default("/posts"),
        auth: this.#auth.bearerAuth,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => deletePostByIdRequestBodySchema)),
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: Posts.DeletePostError,
      },
      options,
    );
  }

  /**
   * List all posts
   *
   * @remarks
   * Get all the posts
   *
   * @returns OK
   *
   * @throws {@link Posts.FilterPostsError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link LogChimpError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  filterPosts(
    request: Posts.FilterPostsRequest = {},
    options?: RequestOptions,
  ): ApiPromise<GetFilterPostResponseBodyFilterPosts, Posts.FilterPostsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/posts/get"),
        auth: orAnonymous(this.#auth.bearerAuth),
        pathParams: [],
        query: [
          { name: "first", value: request.first, schema: s.optional(s.string()) },
          { name: "after", value: request.after, schema: s.optional(s.string()) },
          { name: "created", value: request.created, schema: s.optional(s.lazy(() => sortTypeEnumSchema)) },
        ],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => getFilterPostRequestBodySchema)),
        },
      },
      {
        success: { kind: "json", schema: getFilterPostResponseBodyFilterPostsSchema },
        errorFactory: Posts.FilterPostsError,
      },
      options,
    );
  }

  /**
   * Get post votes
   *
   * @remarks
   * Get all the votes for a post
   *
   * @returns OK
   *
   * @throws {@link Posts.GetPostVotesError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link LogChimpError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getPostVotes(
    request: Posts.GetPostVotesRequest,
    options?: RequestOptions,
  ): ApiPromise<GetPostVotesResponseBody, Posts.GetPostVotesError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/posts/{post_id}/votes"),
        auth: orAnonymous(this.#auth.bearerAuth),
        pathParams: [{ name: "post_id", value: request.postId, schema: s.string() }],
        query: [
          { name: "first", value: request.first, schema: s.optional(s.string()) },
          { name: "after", value: request.after, schema: s.optional(s.string()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: getPostVotesResponseBodySchema },
        errorFactory: Posts.GetPostVotesError,
      },
      options,
    );
  }

  /**
   * Post by Slug
   *
   * @remarks
   * Get post by Slug
   *
   * @returns OK
   *
   * @throws {@link Posts.PostBySlugError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link LogChimpError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  postBySlug(
    request: Posts.PostBySlugRequest = {},
    options?: RequestOptions,
  ): ApiPromise<GetPostBySlugResponseBody, Posts.PostBySlugError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/posts/slug"),
        auth: orAnonymous(this.#auth.bearerAuth),
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => getPostBySlugRequestBodySchema)),
        },
      },
      {
        success: { kind: "json", schema: getPostBySlugResponseBodySchema },
        errorFactory: Posts.PostBySlugError,
      },
      options,
    );
  }

  /**
   * Remove vote on behalf of user from a post
   *
   * @remarks
   * Remove vote on behalf of user from a post
   *
   * @returns Vote deletion request accepted.
   *
   * @throws {@link Posts.RemoveVoteOnBehalfOfUserError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link LogChimpError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  removeVoteOnBehalfOfUser(
    request: Posts.RemoveVoteOnBehalfOfUserRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, Posts.RemoveVoteOnBehalfOfUserError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default("/posts/{post_id}/votes/{user_id}"),
        auth: this.#auth.bearerAuth,
        pathParams: [
          { name: "post_id", value: request.postId, schema: s.string() },
          { name: "user_id", value: request.userId, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Posts.RemoveVoteOnBehalfOfUserError,
      },
      options,
    );
  }

  /**
   * Update post
   *
   * @remarks
   * Update a post
   *
   * @returns OK
   *
   * @throws {@link Posts.UpdatePostError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link LogChimpError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  updatePost(
    request: Posts.UpdatePostRequest = {},
    options?: RequestOptions,
  ): ApiPromise<UpdatePostResponseBody, Posts.UpdatePostError> {
    return this.#rawClient.execute(
      {
        method: "PATCH",
        urlTemplate: this.#servers.default("/posts"),
        auth: this.#auth.bearerAuth,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => updatePostEeRequestBodySchema)),
        },
      },
      {
        success: { kind: "json", schema: updatePostResponseBodySchema },
        errorFactory: Posts.UpdatePostError,
      },
      options,
    );
  }
}

export namespace Posts {
  export type AddVoteOnBehalfOfUserRequest = {
    /** ID of the post */
    postId: string;
    /** ID of the user */
    userId: string;
  };

  export class AddVoteOnBehalfOfUserError extends ApiError {
    declare readonly payload:
      | Declared<"invalidAuthHeaderErrorCode", InvalidAuthHeaderErrorCode>
      | Declared<"postsVotesResponseAddVoteOnBehalfOfUser", PostsVotesResponseAddVoteOnBehalfOfUser>
      | Declared<"postsVotesResponseAddVoteOnBehalfOfUserOneOf", PostsVotesResponseAddVoteOnBehalfOfUserOneOf>
      | Declared<
          "postsVotesResponseAddVoteOnBehalfOfUserOneOfOfUserNotFoundErrorCodeOrPostNotFoundErrorCode",
          PostsVotesResponseAddVoteOnBehalfOfUserOneOfOfUserNotFoundErrorCodeOrPostNotFoundErrorCode
        >
      | Declared<
          "postsVotesResponseAddVoteOnBehalfOfUserOneOfOfUserNotFoundErrorCodeOrPostNotFoundErrorCode2",
          PostsVotesResponseAddVoteOnBehalfOfUserOneOfOfUserNotFoundErrorCodeOrPostNotFoundErrorCode
        >
      | Undeclared;

    static readonly errors: ErrorDecoders<AddVoteOnBehalfOfUserError> = [
      {
        on: 400,
        kind: "invalidAuthHeaderErrorCode",
        decode: { kind: "json", schema: invalidAuthHeaderErrorCodeSchema },
      },
      {
        on: 401,
        kind: "postsVotesResponseAddVoteOnBehalfOfUser",
        decode: { kind: "json", schema: postsVotesResponseAddVoteOnBehalfOfUserSchema },
      },
      {
        on: 403,
        kind: "postsVotesResponseAddVoteOnBehalfOfUserOneOf",
        decode: { kind: "json", schema: postsVotesResponseAddVoteOnBehalfOfUserOneOfSchema },
      },
      {
        on: 404,
        kind: "postsVotesResponseAddVoteOnBehalfOfUserOneOfOfUserNotFoundErrorCodeOrPostNotFoundErrorCode",
        decode: {
          kind: "json",
          schema:
            postsVotesResponseAddVoteOnBehalfOfUserOneOfOfUserNotFoundErrorCodeOrPostNotFoundErrorCodeSchema,
        },
      },
      {
        on: 500,
        kind: "postsVotesResponseAddVoteOnBehalfOfUserOneOfOfUserNotFoundErrorCodeOrPostNotFoundErrorCode2",
        decode: {
          kind: "json",
          schema:
            postsVotesResponseAddVoteOnBehalfOfUserOneOfOfUserNotFoundErrorCodeOrPostNotFoundErrorCodeSchema,
        },
      },
    ];
  }

  export type CreatePostRequest = {
    /** Create post request body */
    body?: CreatePostRequestBody;
  };

  export class CreatePostError extends ApiError {
    declare readonly payload:
      | Declared<"invalidAuthHeaderErrorCode", InvalidAuthHeaderErrorCode>
      | Declared<"postsResponse", PostsResponse>
      | Declared<"postsResponse2", PostsResponse>
      | Declared<"userNotFoundErrorCode", UserNotFoundErrorCode>
      | Declared<"internalServerErrorCode", InternalServerErrorCode>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreatePostError> = [
      {
        on: 400,
        kind: "invalidAuthHeaderErrorCode",
        decode: { kind: "json", schema: invalidAuthHeaderErrorCodeSchema },
      },
      { on: 401, kind: "postsResponse", decode: { kind: "json", schema: postsResponseSchema } },
      { on: 403, kind: "postsResponse2", decode: { kind: "json", schema: postsResponseSchema } },
      {
        on: 404,
        kind: "userNotFoundErrorCode",
        decode: { kind: "json", schema: userNotFoundErrorCodeSchema },
      },
      {
        on: 500,
        kind: "internalServerErrorCode",
        decode: { kind: "json", schema: internalServerErrorCodeSchema },
      },
    ];
  }

  export type DeletePostRequest = {
    body?: DeletePostByIdRequestBody;
  };

  export class DeletePostError extends ApiError {
    declare readonly payload:
      | Declared<"invalidAuthHeaderErrorCode", InvalidAuthHeaderErrorCode>
      | Declared<"postsResponse", PostsResponse>
      | Declared<"postsResponse2", PostsResponse>
      | Declared<"postsResponseUpdatePost", PostsResponseUpdatePost>
      | Declared<"internalServerErrorCode", InternalServerErrorCode>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeletePostError> = [
      {
        on: 400,
        kind: "invalidAuthHeaderErrorCode",
        decode: { kind: "json", schema: invalidAuthHeaderErrorCodeSchema },
      },
      { on: 401, kind: "postsResponse", decode: { kind: "json", schema: postsResponseSchema } },
      { on: 403, kind: "postsResponse2", decode: { kind: "json", schema: postsResponseSchema } },
      {
        on: 404,
        kind: "postsResponseUpdatePost",
        decode: { kind: "json", schema: postsResponseUpdatePostSchema },
      },
      {
        on: 500,
        kind: "internalServerErrorCode",
        decode: { kind: "json", schema: internalServerErrorCodeSchema },
      },
    ];
  }

  export type FilterPostsRequest = {
    /** Number of items to return in a request */
    first?: string;
    /** Cursor for pagination */
    after?: string;
    /** Sort posts by creation date in 'asc' or 'desc' order. */
    created?: SortTypeEnum;
    /** Filter post request body */
    body?: GetFilterPostRequestBody;
  };

  export class FilterPostsError extends ApiError {
    declare readonly payload:
      | Declared<"postsGetResponseFilterPostsOneOf", PostsGetResponseFilterPostsOneOf>
      | Declared<"postsGetResponseFilterPostsOneOfFilterPosts", PostsGetResponseFilterPostsOneOfFilterPosts>
      | Declared<"internalServerErrorCode", InternalServerErrorCode>
      | Undeclared;

    static readonly errors: ErrorDecoders<FilterPostsError> = [
      {
        on: 400,
        kind: "postsGetResponseFilterPostsOneOf",
        decode: { kind: "json", schema: postsGetResponseFilterPostsOneOfSchema },
      },
      {
        on: 403,
        kind: "postsGetResponseFilterPostsOneOfFilterPosts",
        decode: { kind: "json", schema: postsGetResponseFilterPostsOneOfFilterPostsSchema },
      },
      {
        on: 500,
        kind: "internalServerErrorCode",
        decode: { kind: "json", schema: internalServerErrorCodeSchema },
      },
    ];
  }

  export type GetPostVotesRequest = {
    /** ID of the post to get votes for. */
    postId: string;
    /** Number of items to return in a request */
    first?: string;
    /** Cursor for pagination */
    after?: string;
  };

  export class GetPostVotesError extends ApiError {
    declare readonly payload:
      | Declared<"postsVotesResponse", PostsVotesResponse>
      | Declared<"postNotFoundErrorCode", PostNotFoundErrorCode>
      | Declared<"internalServerErrorCode", InternalServerErrorCode>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetPostVotesError> = [
      { on: 403, kind: "postsVotesResponse", decode: { kind: "json", schema: postsVotesResponseSchema } },
      {
        on: 404,
        kind: "postNotFoundErrorCode",
        decode: { kind: "json", schema: postNotFoundErrorCodeSchema },
      },
      {
        on: 500,
        kind: "internalServerErrorCode",
        decode: { kind: "json", schema: internalServerErrorCodeSchema },
      },
    ];
  }

  export type PostBySlugRequest = {
    /** Post by Slug request body */
    body?: GetPostBySlugRequestBody;
  };

  export class PostBySlugError extends ApiError {
    declare readonly payload:
      | Declared<"postsSlugResponse", PostsSlugResponse>
      | Declared<"postNotFoundErrorCode", PostNotFoundErrorCode>
      | Declared<"internalServerErrorCode", InternalServerErrorCode>
      | Undeclared;

    static readonly errors: ErrorDecoders<PostBySlugError> = [
      { on: 403, kind: "postsSlugResponse", decode: { kind: "json", schema: postsSlugResponseSchema } },
      {
        on: 404,
        kind: "postNotFoundErrorCode",
        decode: { kind: "json", schema: postNotFoundErrorCodeSchema },
      },
      {
        on: 500,
        kind: "internalServerErrorCode",
        decode: { kind: "json", schema: internalServerErrorCodeSchema },
      },
    ];
  }

  export type RemoveVoteOnBehalfOfUserRequest = {
    /** ID of the post */
    postId: string;
    /** ID of the user */
    userId: string;
  };

  export class RemoveVoteOnBehalfOfUserError extends ApiError {
    declare readonly payload:
      | Declared<"invalidAuthHeaderErrorCode", InvalidAuthHeaderErrorCode>
      | Declared<"postsVotesResponseAddVoteOnBehalfOfUser", PostsVotesResponseAddVoteOnBehalfOfUser>
      | Declared<"postsVotesResponseAddVoteOnBehalfOfUserOneOf", PostsVotesResponseAddVoteOnBehalfOfUserOneOf>
      | Declared<
          "postsVotesResponseAddVoteOnBehalfOfUserOneOfOfUserNotFoundErrorCodeOrPostNotFoundErrorCode",
          PostsVotesResponseAddVoteOnBehalfOfUserOneOfOfUserNotFoundErrorCodeOrPostNotFoundErrorCode
        >
      | Declared<
          "postsVotesResponseAddVoteOnBehalfOfUserOneOfOfUserNotFoundErrorCodeOrPostNotFoundErrorCode2",
          PostsVotesResponseAddVoteOnBehalfOfUserOneOfOfUserNotFoundErrorCodeOrPostNotFoundErrorCode
        >
      | Undeclared;

    static readonly errors: ErrorDecoders<RemoveVoteOnBehalfOfUserError> = [
      {
        on: 400,
        kind: "invalidAuthHeaderErrorCode",
        decode: { kind: "json", schema: invalidAuthHeaderErrorCodeSchema },
      },
      {
        on: 401,
        kind: "postsVotesResponseAddVoteOnBehalfOfUser",
        decode: { kind: "json", schema: postsVotesResponseAddVoteOnBehalfOfUserSchema },
      },
      {
        on: 403,
        kind: "postsVotesResponseAddVoteOnBehalfOfUserOneOf",
        decode: { kind: "json", schema: postsVotesResponseAddVoteOnBehalfOfUserOneOfSchema },
      },
      {
        on: 404,
        kind: "postsVotesResponseAddVoteOnBehalfOfUserOneOfOfUserNotFoundErrorCodeOrPostNotFoundErrorCode",
        decode: {
          kind: "json",
          schema:
            postsVotesResponseAddVoteOnBehalfOfUserOneOfOfUserNotFoundErrorCodeOrPostNotFoundErrorCodeSchema,
        },
      },
      {
        on: 500,
        kind: "postsVotesResponseAddVoteOnBehalfOfUserOneOfOfUserNotFoundErrorCodeOrPostNotFoundErrorCode2",
        decode: {
          kind: "json",
          schema:
            postsVotesResponseAddVoteOnBehalfOfUserOneOfOfUserNotFoundErrorCodeOrPostNotFoundErrorCodeSchema,
        },
      },
    ];
  }

  export type UpdatePostRequest = {
    body?: UpdatePostEeRequestBody;
  };

  export class UpdatePostError extends ApiError {
    declare readonly payload:
      | Declared<"invalidAuthHeaderErrorCode", InvalidAuthHeaderErrorCode>
      | Declared<"postsResponse", PostsResponse>
      | Declared<"postsResponse2", PostsResponse>
      | Declared<"postsResponseUpdatePost", PostsResponseUpdatePost>
      | Declared<"internalServerErrorCode", InternalServerErrorCode>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdatePostError> = [
      {
        on: 400,
        kind: "invalidAuthHeaderErrorCode",
        decode: { kind: "json", schema: invalidAuthHeaderErrorCodeSchema },
      },
      { on: 401, kind: "postsResponse", decode: { kind: "json", schema: postsResponseSchema } },
      { on: 403, kind: "postsResponse2", decode: { kind: "json", schema: postsResponseSchema } },
      {
        on: 404,
        kind: "postsResponseUpdatePost",
        decode: { kind: "json", schema: postsResponseUpdatePostSchema },
      },
      {
        on: 500,
        kind: "internalServerErrorCode",
        decode: { kind: "json", schema: internalServerErrorCodeSchema },
      },
    ];
  }
}
