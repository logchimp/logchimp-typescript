import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  addVoteToPostRequestBodySchema,
  type AddVoteToPostRequestBody,
} from "../models/add-vote-to-post-request-body.js";
import {
  addVoteToPostResponseBodySchema,
  type AddVoteToPostResponseBody,
} from "../models/add-vote-to-post-response-body.js";
import {
  internalServerErrorCodeSchema,
  type InternalServerErrorCode,
} from "../models/internal-server-error-code.js";
import {
  invalidAuthHeaderErrorCodeSchema,
  type InvalidAuthHeaderErrorCode,
} from "../models/invalid-auth-header-error-code.js";
import {
  removeVoteRequestBodySchema,
  type RemoveVoteRequestBody,
} from "../models/remove-vote-request-body.js";
import {
  removeVoteResponseBodySchema,
  type RemoveVoteResponseBody,
} from "../models/remove-vote-response-body.js";
import {
  votesResponseAddVoteToPostSchema,
  type VotesResponseAddVoteToPost,
} from "../models/unions/votes-response-add-vote-to-post.js";
import { votesResponseSchema, type VotesResponse } from "../models/unions/votes-response.js";
import { voteExistsErrorCodeSchema, type VoteExistsErrorCode } from "../models/vote-exists-error-code.js";
import type { Servers } from "../servers.js";

export class VotesApi {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Add Vote to post
   *
   * @remarks
   * Vote on a post
   *
   * @returns Vote added
   *
   * @throws {@link VotesApi.AddVoteToPostError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link LogChimpError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  addVoteToPost(
    request: VotesApi.AddVoteToPostRequest = {},
    options?: RequestOptions,
  ): ApiPromise<AddVoteToPostResponseBody, VotesApi.AddVoteToPostError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/votes"),
        auth: this.#auth.bearerAuth,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => addVoteToPostRequestBodySchema)),
        },
      },
      {
        success: { kind: "json", schema: addVoteToPostResponseBodySchema },
        errorFactory: VotesApi.AddVoteToPostError,
      },
      options,
    );
  }

  /**
   * Remove vote from post
   *
   * @remarks
   * Remove vote from a post
   *
   * @returns Vote removed
   *
   * @throws {@link VotesApi.RemoveVoteFromPostError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link LogChimpError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  removeVoteFromPost(
    request: VotesApi.RemoveVoteFromPostRequest = {},
    options?: RequestOptions,
  ): ApiPromise<RemoveVoteResponseBody, VotesApi.RemoveVoteFromPostError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default("/votes"),
        auth: this.#auth.bearerAuth,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => removeVoteRequestBodySchema)),
        },
      },
      {
        success: { kind: "json", schema: removeVoteResponseBodySchema },
        errorFactory: VotesApi.RemoveVoteFromPostError,
      },
      options,
    );
  }
}

export namespace VotesApi {
  export type AddVoteToPostRequest = {
    body?: AddVoteToPostRequestBody;
  };

  export class AddVoteToPostError extends ApiError {
    declare readonly payload:
      | Declared<"invalidAuthHeaderErrorCode", InvalidAuthHeaderErrorCode>
      | Declared<"votesResponse", VotesResponse>
      | Declared<"votesResponse2", VotesResponse>
      | Declared<"votesResponseAddVoteToPost", VotesResponseAddVoteToPost>
      | Declared<"voteExistsErrorCode", VoteExistsErrorCode>
      | Declared<"internalServerErrorCode", InternalServerErrorCode>
      | Undeclared;

    static readonly errors: ErrorDecoders<AddVoteToPostError> = [
      {
        on: 400,
        kind: "invalidAuthHeaderErrorCode",
        decode: { kind: "json", schema: invalidAuthHeaderErrorCodeSchema },
      },
      { on: 401, kind: "votesResponse", decode: { kind: "json", schema: votesResponseSchema } },
      { on: 403, kind: "votesResponse2", decode: { kind: "json", schema: votesResponseSchema } },
      {
        on: 404,
        kind: "votesResponseAddVoteToPost",
        decode: { kind: "json", schema: votesResponseAddVoteToPostSchema },
      },
      { on: 409, kind: "voteExistsErrorCode", decode: { kind: "json", schema: voteExistsErrorCodeSchema } },
      {
        on: 500,
        kind: "internalServerErrorCode",
        decode: { kind: "json", schema: internalServerErrorCodeSchema },
      },
    ];
  }

  export type RemoveVoteFromPostRequest = {
    body?: RemoveVoteRequestBody;
  };

  export class RemoveVoteFromPostError extends ApiError {
    declare readonly payload:
      | Declared<"invalidAuthHeaderErrorCode", InvalidAuthHeaderErrorCode>
      | Declared<"votesResponse", VotesResponse>
      | Declared<"votesResponse2", VotesResponse>
      | Declared<"votesResponse3", VotesResponse>
      | Declared<"internalServerErrorCode", InternalServerErrorCode>
      | Undeclared;

    static readonly errors: ErrorDecoders<RemoveVoteFromPostError> = [
      {
        on: 400,
        kind: "invalidAuthHeaderErrorCode",
        decode: { kind: "json", schema: invalidAuthHeaderErrorCodeSchema },
      },
      { on: 401, kind: "votesResponse", decode: { kind: "json", schema: votesResponseSchema } },
      { on: 403, kind: "votesResponse2", decode: { kind: "json", schema: votesResponseSchema } },
      { on: 404, kind: "votesResponse3", decode: { kind: "json", schema: votesResponseSchema } },
      {
        on: 500,
        kind: "internalServerErrorCode",
        decode: { kind: "json", schema: internalServerErrorCodeSchema },
      },
    ];
  }
}
