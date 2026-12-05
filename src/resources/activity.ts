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
  createPostCommentRequestBodySchema,
  type CreatePostCommentRequestBody,
} from "../models/create-post-comment-request-body.js";
import {
  createPostCommentResponseBodySchema,
  type CreatePostCommentResponseBody,
} from "../models/create-post-comment-response-body.js";
import {
  getPostActivityResponseBodySchema,
  type GetPostActivityResponseBody,
} from "../models/get-post-activity-response-body.js";
import {
  internalServerErrorCodeSchema,
  type InternalServerErrorCode,
} from "../models/internal-server-error-code.js";
import {
  invalidAuthHeaderErrorCodeSchema,
  type InvalidAuthHeaderErrorCode,
} from "../models/invalid-auth-header-error-code.js";
import {
  postActivityVisibilityEnumSchema,
  type PostActivityVisibilityEnum,
} from "../models/post-activity-visibility-enum.js";
import {
  postNotFoundErrorCodeSchema,
  type PostNotFoundErrorCode,
} from "../models/post-not-found-error-code.js";
import {
  postsActivityResponseSchema,
  type PostsActivityResponse,
} from "../models/unions/posts-activity-response.js";
import {
  postsCommentsResponsePostCommentOneOfSchema,
  type PostsCommentsResponsePostCommentOneOf,
} from "../models/unions/posts-comments-response-post-comment-one-of.js";
import {
  postsCommentsResponsePostCommentSchema,
  type PostsCommentsResponsePostComment,
} from "../models/unions/posts-comments-response-post-comment.js";
import {
  postsCommentsResponseSchema,
  type PostsCommentsResponse,
} from "../models/unions/posts-comments-response.js";
import {
  updatePostCommentRequestBodySchema,
  type UpdatePostCommentRequestBody,
} from "../models/update-post-comment-request-body.js";
import {
  updatePostCommentResponseBodySchema,
  type UpdatePostCommentResponseBody,
} from "../models/update-post-comment-response-body.js";
import type { Servers } from "../servers.js";

/**
 * Endpoints related to posts activity (including comments).
 */
export class Activity {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Delete comment
   *
   * @remarks
   * Delete comment
   *
   * @returns No content
   *
   * @throws {@link Activity.DeleteCommentError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link LogChimpError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteComment(
    request: Activity.DeleteCommentRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, Activity.DeleteCommentError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default("/posts/{post_id}/comments/{comment_id}"),
        auth: this.#auth.bearerAuth,
        pathParams: [
          { name: "post_id", value: request.postId, schema: s.string() },
          { name: "comment_id", value: request.commentId, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Activity.DeleteCommentError,
      },
      options,
    );
  }

  /**
   * Get post activity
   *
   * @remarks
   * Get post activity
   *
   * @returns OK
   *
   * @throws {@link Activity.GetPostActivityError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link LogChimpError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getPostActivity(
    request: Activity.GetPostActivityRequest,
    options?: RequestOptions,
  ): ApiPromise<GetPostActivityResponseBody, Activity.GetPostActivityError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/posts/{post_id}/activity"),
        auth: orAnonymous(this.#auth.bearerAuth),
        pathParams: [{ name: "post_id", value: request.postId, schema: s.string() }],
        query: [
          {
            name: "visibility",
            value: request.visibility,
            schema: s.optional(s.lazy(() => postActivityVisibilityEnumSchema)),
          },
          { name: "page", value: request.page, schema: s.optional(s.string()) },
          { name: "limit", value: request.limit, schema: s.optional(s.string()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: getPostActivityResponseBodySchema },
        errorFactory: Activity.GetPostActivityError,
      },
      options,
    );
  }

  /**
   * Post comment
   *
   * @remarks
   * Submit a comment to a post for the given `post_id`.
   *
   * @returns OK
   *
   * @throws {@link Activity.PostCommentError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link LogChimpError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  postComment(
    request: Activity.PostCommentRequest,
    options?: RequestOptions,
  ): ApiPromise<CreatePostCommentResponseBody, Activity.PostCommentError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/posts/{post_id}/comments"),
        auth: this.#auth.bearerAuth,
        pathParams: [{ name: "post_id", value: request.postId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => createPostCommentRequestBodySchema)),
        },
      },
      {
        success: { kind: "json", schema: createPostCommentResponseBodySchema },
        errorFactory: Activity.PostCommentError,
      },
      options,
    );
  }

  /**
   * Update comment
   *
   * @remarks
   * Update comment
   *
   * @returns OK
   *
   * @throws {@link Activity.UpdateCommentError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link LogChimpError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  updateComment(
    request: Activity.UpdateCommentRequest,
    options?: RequestOptions,
  ): ApiPromise<UpdatePostCommentResponseBody, Activity.UpdateCommentError> {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.default("/posts/{post_id}/comments/{comment_id}"),
        auth: this.#auth.bearerAuth,
        pathParams: [
          { name: "post_id", value: request.postId, schema: s.string() },
          { name: "comment_id", value: request.commentId, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "json", value: request.body, schema: updatePostCommentRequestBodySchema },
      },
      {
        success: { kind: "json", schema: updatePostCommentResponseBodySchema },
        errorFactory: Activity.UpdateCommentError,
      },
      options,
    );
  }
}

export namespace Activity {
  export type DeleteCommentRequest = {
    /** ID of the post */
    postId: string;
    /** ID of the comment */
    commentId: string;
  };

  export class DeleteCommentError extends ApiError {
    declare readonly payload:
      | Declared<"invalidAuthHeaderErrorCode", InvalidAuthHeaderErrorCode>
      | Declared<"postsCommentsResponse", PostsCommentsResponse>
      | Declared<"postsCommentsResponsePostComment", PostsCommentsResponsePostComment>
      | Declared<"postsCommentsResponse2", PostsCommentsResponse>
      | Declared<"internalServerErrorCode", InternalServerErrorCode>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteCommentError> = [
      {
        on: 400,
        kind: "invalidAuthHeaderErrorCode",
        decode: { kind: "json", schema: invalidAuthHeaderErrorCodeSchema },
      },
      {
        on: 401,
        kind: "postsCommentsResponse",
        decode: { kind: "json", schema: postsCommentsResponseSchema },
      },
      {
        on: 403,
        kind: "postsCommentsResponsePostComment",
        decode: { kind: "json", schema: postsCommentsResponsePostCommentSchema },
      },
      {
        on: 404,
        kind: "postsCommentsResponse2",
        decode: { kind: "json", schema: postsCommentsResponseSchema },
      },
      {
        on: 500,
        kind: "internalServerErrorCode",
        decode: { kind: "json", schema: internalServerErrorCodeSchema },
      },
    ];
  }

  export type GetPostActivityRequest = {
    /** ID of the post */
    postId: string;
    visibility?: PostActivityVisibilityEnum;
    /** Page number of the results to fetch. Default to page 1. */
    page?: string;
    /** "Number of posts to return in a single request. Default to 10 activities per page." */
    limit?: string;
  };

  export class GetPostActivityError extends ApiError {
    declare readonly payload:
      | Declared<"postsActivityResponse", PostsActivityResponse>
      | Declared<"postNotFoundErrorCode", PostNotFoundErrorCode>
      | Declared<"internalServerErrorCode", InternalServerErrorCode>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetPostActivityError> = [
      {
        on: 403,
        kind: "postsActivityResponse",
        decode: { kind: "json", schema: postsActivityResponseSchema },
      },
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

  export type PostCommentRequest = {
    /** ID of the post */
    postId: string;
    body?: CreatePostCommentRequestBody;
  };

  export class PostCommentError extends ApiError {
    declare readonly payload:
      | Declared<"invalidAuthHeaderErrorCode", InvalidAuthHeaderErrorCode>
      | Declared<"postsCommentsResponse", PostsCommentsResponse>
      | Declared<"postsCommentsResponsePostComment", PostsCommentsResponsePostComment>
      | Declared<"postsCommentsResponsePostCommentOneOf", PostsCommentsResponsePostCommentOneOf>
      | Declared<"internalServerErrorCode", InternalServerErrorCode>
      | Undeclared;

    static readonly errors: ErrorDecoders<PostCommentError> = [
      {
        on: 400,
        kind: "invalidAuthHeaderErrorCode",
        decode: { kind: "json", schema: invalidAuthHeaderErrorCodeSchema },
      },
      {
        on: 401,
        kind: "postsCommentsResponse",
        decode: { kind: "json", schema: postsCommentsResponseSchema },
      },
      {
        on: 403,
        kind: "postsCommentsResponsePostComment",
        decode: { kind: "json", schema: postsCommentsResponsePostCommentSchema },
      },
      {
        on: 404,
        kind: "postsCommentsResponsePostCommentOneOf",
        decode: { kind: "json", schema: postsCommentsResponsePostCommentOneOfSchema },
      },
      {
        on: 500,
        kind: "internalServerErrorCode",
        decode: { kind: "json", schema: internalServerErrorCodeSchema },
      },
    ];
  }

  export type UpdateCommentRequest = {
    /** ID of the post */
    postId: string;
    /** ID of the comment */
    commentId: string;
    body: UpdatePostCommentRequestBody;
  };

  export class UpdateCommentError extends ApiError {
    declare readonly payload:
      | Declared<"invalidAuthHeaderErrorCode", InvalidAuthHeaderErrorCode>
      | Declared<"postsCommentsResponse", PostsCommentsResponse>
      | Declared<"postsCommentsResponsePostComment", PostsCommentsResponsePostComment>
      | Declared<"postsCommentsResponse2", PostsCommentsResponse>
      | Declared<"internalServerErrorCode", InternalServerErrorCode>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateCommentError> = [
      {
        on: 400,
        kind: "invalidAuthHeaderErrorCode",
        decode: { kind: "json", schema: invalidAuthHeaderErrorCodeSchema },
      },
      {
        on: 401,
        kind: "postsCommentsResponse",
        decode: { kind: "json", schema: postsCommentsResponseSchema },
      },
      {
        on: 403,
        kind: "postsCommentsResponsePostComment",
        decode: { kind: "json", schema: postsCommentsResponsePostCommentSchema },
      },
      {
        on: 404,
        kind: "postsCommentsResponse2",
        decode: { kind: "json", schema: postsCommentsResponseSchema },
      },
      {
        on: 500,
        kind: "internalServerErrorCode",
        decode: { kind: "json", schema: internalServerErrorCodeSchema },
      },
    ];
  }
}
