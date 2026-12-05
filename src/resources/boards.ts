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
  checkBoardNameRequestBodySchema,
  type CheckBoardNameRequestBody,
} from "../models/check-board-name-request-body.js";
import {
  checkBoardSlugRequestBodySchema,
  type CheckBoardSlugRequestBody,
} from "../models/check-board-slug-request-body.js";
import {
  checkBoardSlugResponseBodySchema,
  type CheckBoardSlugResponseBody,
} from "../models/check-board-slug-response-body.js";
import {
  createBoardRequestBodySchema,
  type CreateBoardRequestBody,
} from "../models/create-board-request-body.js";
import {
  createBoardResponseBodySchema,
  type CreateBoardResponseBody,
} from "../models/create-board-response-body.js";
import {
  deleteBoardRequestBodySchema,
  type DeleteBoardRequestBody,
} from "../models/delete-board-request-body.js";
import {
  getBoardByUrlResponseBodySchema,
  type GetBoardByUrlResponseBody,
} from "../models/get-board-by-url-response-body.js";
import {
  getBoardsResponseBodySchema,
  type GetBoardsResponseBody,
} from "../models/get-boards-response-body.js";
import {
  invalidAuthHeaderErrorCodeSchema,
  type InvalidAuthHeaderErrorCode,
} from "../models/invalid-auth-header-error-code.js";
import {
  sortTypeEnumVariantGbnowgSchema,
  type SortTypeEnumVariantGbnowg,
} from "../models/sort-type-enum-variant-gbnowg.js";
import {
  boardsCheckNameResponseCheckBoardNameOneOfSchema,
  type BoardsCheckNameResponseCheckBoardNameOneOf,
} from "../models/unions/boards-check-name-response-check-board-name-one-of.js";
import {
  boardsCheckNameResponseCheckBoardNameSchema,
  type BoardsCheckNameResponseCheckBoardName,
} from "../models/unions/boards-check-name-response-check-board-name.js";
import {
  boardsCheckNameResponseSchema,
  type BoardsCheckNameResponse,
} from "../models/unions/boards-check-name-response.js";
import {
  boardsCheckSlugResponseCheckBoardSlugOneOfSchema,
  type BoardsCheckSlugResponseCheckBoardSlugOneOf,
} from "../models/unions/boards-check-slug-response-check-board-slug-one-of.js";
import {
  boardsCheckSlugResponseCheckBoardSlugSchema,
  type BoardsCheckSlugResponseCheckBoardSlug,
} from "../models/unions/boards-check-slug-response-check-board-slug.js";
import {
  boardsCheckSlugResponseSchema,
  type BoardsCheckSlugResponse,
} from "../models/unions/boards-check-slug-response.js";
import {
  boardsGetResponseListBoardsSchema,
  type BoardsGetResponseListBoards,
} from "../models/unions/boards-get-response-list-boards.js";
import { boardsGetResponseSchema, type BoardsGetResponse } from "../models/unions/boards-get-response.js";
import {
  boardsResponseDeleteBoardSchema,
  type BoardsResponseDeleteBoard,
} from "../models/unions/boards-response-delete-board.js";
import {
  boardsResponseFilterPublicBoardsOneOfSchema,
  type BoardsResponseFilterPublicBoardsOneOf,
} from "../models/unions/boards-response-filter-public-boards-one-of.js";
import {
  boardsResponseFilterPublicBoardsSchema,
  type BoardsResponseFilterPublicBoards,
} from "../models/unions/boards-response-filter-public-boards.js";
import {
  boardsResponseGetBoardByUrlSchema,
  type BoardsResponseGetBoardByUrl,
} from "../models/unions/boards-response-get-board-by-url.js";
import { boardsResponseSchema, type BoardsResponse } from "../models/unions/boards-response.js";
import {
  filterBoardResponseBodyFilterPublicBoardsSchema,
  type FilterBoardResponseBodyFilterPublicBoards,
} from "../models/unions/filter-board-response-body-filter-public-boards.js";
import {
  updateBoardRequestBodySchema,
  type UpdateBoardRequestBody,
} from "../models/update-board-request-body.js";
import {
  updateBoardResponseBodySchema,
  type UpdateBoardResponseBody,
} from "../models/update-board-response-body.js";
import {
  userNotFoundErrorCodeSchema,
  type UserNotFoundErrorCode,
} from "../models/user-not-found-error-code.js";
import type { Servers } from "../servers.js";

/**
 * Endpoints related to boards
 */
export class Boards {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Check availability of the board name
   *
   * @remarks
   * This endpoint is deprecated and will be removed in next major release.
   *
   * @returns OK
   *
   * @throws {@link Boards.CheckBoardNameError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link LogChimpError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   *
   * @deprecated
   */
  checkBoardName(
    request: Boards.CheckBoardNameRequest = {},
    options?: RequestOptions,
  ): ApiPromise<CheckBoardSlugResponseBody, Boards.CheckBoardNameError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/boards/check-name"),
        auth: this.#auth.bearerAuth,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => checkBoardNameRequestBodySchema)),
        },
      },
      {
        success: { kind: "json", schema: checkBoardSlugResponseBodySchema },
        errorFactory: Boards.CheckBoardNameError,
      },
      options,
    );
  }

  /**
   * Check availability of the board slug
   *
   * @remarks
   * Check availability of the board slug
   *
   * @returns OK
   *
   * @throws {@link Boards.CheckBoardSlugError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link LogChimpError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  checkBoardSlug(
    request: Boards.CheckBoardSlugRequest = {},
    options?: RequestOptions,
  ): ApiPromise<CheckBoardSlugResponseBody, Boards.CheckBoardSlugError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/boards/check-slug"),
        auth: this.#auth.bearerAuth,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => checkBoardSlugRequestBodySchema)),
        },
      },
      {
        success: { kind: "json", schema: checkBoardSlugResponseBodySchema },
        errorFactory: Boards.CheckBoardSlugError,
      },
      options,
    );
  }

  /**
   * Create new board
   *
   * @remarks
   * Create new board
   *
   * @returns OK
   *
   * @throws {@link Boards.CreateBoardError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link LogChimpError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  createBoard(
    request: Boards.CreateBoardRequest = {},
    options?: RequestOptions,
  ): ApiPromise<CreateBoardResponseBody, Boards.CreateBoardError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/boards"),
        auth: this.#auth.bearerAuth,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => createBoardRequestBodySchema)),
        },
      },
      {
        success: { kind: "json", schema: createBoardResponseBodySchema },
        errorFactory: Boards.CreateBoardError,
      },
      options,
    );
  }

  /**
   * Delete board
   *
   * @remarks
   * Delete board
   *
   * @returns No content
   *
   * @throws {@link Boards.DeleteBoardError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link LogChimpError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteBoard(
    request: Boards.DeleteBoardRequest = {},
    options?: RequestOptions,
  ): ApiPromise<undefined, Boards.DeleteBoardError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default("/boards"),
        auth: this.#auth.bearerAuth,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => deleteBoardRequestBodySchema)),
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: Boards.DeleteBoardError,
      },
      options,
    );
  }

  /**
   * List all public boards
   *
   * @remarks
   * Get all the public boards.
   *
   * @returns OK
   *
   * @throws {@link Boards.FilterPublicBoardsError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link LogChimpError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  filterPublicBoards(
    request: Boards.FilterPublicBoardsRequest = {},
    options?: RequestOptions,
  ): ApiPromise<FilterBoardResponseBodyFilterPublicBoards, Boards.FilterPublicBoardsError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/boards"),
        auth: orAnonymous(this.#auth.bearerAuth),
        pathParams: [],
        query: [
          { name: "first", value: request.first, schema: s.optional(s.string()) },
          { name: "after", value: request.after, schema: s.optional(s.string()) },
          {
            name: "created",
            value: request.created,
            schema: s.optional(s.lazy(() => sortTypeEnumVariantGbnowgSchema)),
          },
          { name: "limit", value: request.limit, schema: s.defaulted(s.string(), "10") },
          { name: "page", value: request.page, schema: s.defaulted(s.string(), "1") },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: filterBoardResponseBodyFilterPublicBoardsSchema },
        errorFactory: Boards.FilterPublicBoardsError,
      },
      options,
    );
  }

  /**
   * Board by Url
   *
   * @remarks
   * Get board by Url
   *
   * @returns OK
   *
   * @throws {@link Boards.GetBoardByUrlError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link LogChimpError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getBoardByUrl(
    request: Boards.GetBoardByUrlRequest,
    options?: RequestOptions,
  ): ApiPromise<GetBoardByUrlResponseBody, Boards.GetBoardByUrlError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/boards/{url}"),
        auth: orAnonymous(this.#auth.bearerAuth),
        pathParams: [{ name: "url", value: request.url, schema: s.string() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: getBoardByUrlResponseBodySchema },
        errorFactory: Boards.GetBoardByUrlError,
      },
      options,
    );
  }

  /**
   * List all boards
   *
   * @remarks
   * Get all public/private boards.
   *
   * @returns OK
   *
   * @throws {@link Boards.ListBoardsError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link LogChimpError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listBoards(
    request: Boards.ListBoardsRequest = {},
    options?: RequestOptions,
  ): ApiPromise<GetBoardsResponseBody, Boards.ListBoardsError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/boards/get"),
        auth: orAnonymous(this.#auth.bearerAuth),
        pathParams: [],
        query: [
          {
            name: "created",
            value: request.created,
            schema: s.optional(s.lazy(() => sortTypeEnumVariantGbnowgSchema)),
          },
          { name: "limit", value: request.limit, schema: s.defaulted(s.string(), "10") },
          { name: "page", value: request.page, schema: s.defaulted(s.string(), "1") },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: getBoardsResponseBodySchema },
        errorFactory: Boards.ListBoardsError,
      },
      options,
    );
  }

  /**
   * Update board
   *
   * @remarks
   * Update board
   *
   * @returns OK
   *
   * @throws {@link Boards.UpdateBoardError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link LogChimpError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  updateBoard(
    request: Boards.UpdateBoardRequest = {},
    options?: RequestOptions,
  ): ApiPromise<UpdateBoardResponseBody, Boards.UpdateBoardError> {
    return this.#rawClient.execute(
      {
        method: "PATCH",
        urlTemplate: this.#servers.default("/boards"),
        auth: this.#auth.bearerAuth,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => updateBoardRequestBodySchema)),
        },
      },
      {
        success: { kind: "json", schema: updateBoardResponseBodySchema },
        errorFactory: Boards.UpdateBoardError,
      },
      options,
    );
  }
}

export namespace Boards {
  export type CheckBoardNameRequest = {
    body?: CheckBoardNameRequestBody;
  };

  export class CheckBoardNameError extends ApiError {
    declare readonly payload:
      | Declared<"boardsCheckNameResponse", BoardsCheckNameResponse>
      | Declared<"boardsCheckNameResponseCheckBoardName", BoardsCheckNameResponseCheckBoardName>
      | Declared<"boardsCheckNameResponseCheckBoardNameOneOf", BoardsCheckNameResponseCheckBoardNameOneOf>
      | Declared<"boardsCheckNameResponse2", BoardsCheckNameResponse>
      | Undeclared;

    static readonly errors: ErrorDecoders<CheckBoardNameError> = [
      {
        on: 400,
        kind: "boardsCheckNameResponse",
        decode: { kind: "json", schema: boardsCheckNameResponseSchema },
      },
      {
        on: 401,
        kind: "boardsCheckNameResponseCheckBoardName",
        decode: { kind: "json", schema: boardsCheckNameResponseCheckBoardNameSchema },
      },
      {
        on: 403,
        kind: "boardsCheckNameResponseCheckBoardNameOneOf",
        decode: { kind: "json", schema: boardsCheckNameResponseCheckBoardNameOneOfSchema },
      },
      {
        on: 500,
        kind: "boardsCheckNameResponse2",
        decode: { kind: "json", schema: boardsCheckNameResponseSchema },
      },
    ];
  }

  export type CheckBoardSlugRequest = {
    body?: CheckBoardSlugRequestBody;
  };

  export class CheckBoardSlugError extends ApiError {
    declare readonly payload:
      | Declared<"boardsCheckSlugResponse", BoardsCheckSlugResponse>
      | Declared<"boardsCheckSlugResponseCheckBoardSlug", BoardsCheckSlugResponseCheckBoardSlug>
      | Declared<"boardsCheckSlugResponseCheckBoardSlugOneOf", BoardsCheckSlugResponseCheckBoardSlugOneOf>
      | Declared<"userNotFoundErrorCode", UserNotFoundErrorCode>
      | Declared<"boardsCheckSlugResponse2", BoardsCheckSlugResponse>
      | Undeclared;

    static readonly errors: ErrorDecoders<CheckBoardSlugError> = [
      {
        on: 400,
        kind: "boardsCheckSlugResponse",
        decode: { kind: "json", schema: boardsCheckSlugResponseSchema },
      },
      {
        on: 401,
        kind: "boardsCheckSlugResponseCheckBoardSlug",
        decode: { kind: "json", schema: boardsCheckSlugResponseCheckBoardSlugSchema },
      },
      {
        on: 403,
        kind: "boardsCheckSlugResponseCheckBoardSlugOneOf",
        decode: { kind: "json", schema: boardsCheckSlugResponseCheckBoardSlugOneOfSchema },
      },
      {
        on: 404,
        kind: "userNotFoundErrorCode",
        decode: { kind: "json", schema: userNotFoundErrorCodeSchema },
      },
      {
        on: 500,
        kind: "boardsCheckSlugResponse2",
        decode: { kind: "json", schema: boardsCheckSlugResponseSchema },
      },
    ];
  }

  export type CreateBoardRequest = {
    body?: CreateBoardRequestBody;
  };

  export class CreateBoardError extends ApiError {
    declare readonly payload:
      | Declared<"invalidAuthHeaderErrorCode", InvalidAuthHeaderErrorCode>
      | Declared<"boardsResponse", BoardsResponse>
      | Declared<"boardsResponseFilterPublicBoards", BoardsResponseFilterPublicBoards>
      | Declared<"userNotFoundErrorCode", UserNotFoundErrorCode>
      | Declared<"boardsResponseFilterPublicBoardsOneOf", BoardsResponseFilterPublicBoardsOneOf>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateBoardError> = [
      {
        on: 400,
        kind: "invalidAuthHeaderErrorCode",
        decode: { kind: "json", schema: invalidAuthHeaderErrorCodeSchema },
      },
      { on: 401, kind: "boardsResponse", decode: { kind: "json", schema: boardsResponseSchema } },
      {
        on: 403,
        kind: "boardsResponseFilterPublicBoards",
        decode: { kind: "json", schema: boardsResponseFilterPublicBoardsSchema },
      },
      {
        on: 404,
        kind: "userNotFoundErrorCode",
        decode: { kind: "json", schema: userNotFoundErrorCodeSchema },
      },
      {
        on: 500,
        kind: "boardsResponseFilterPublicBoardsOneOf",
        decode: { kind: "json", schema: boardsResponseFilterPublicBoardsOneOfSchema },
      },
    ];
  }

  export type DeleteBoardRequest = {
    body?: DeleteBoardRequestBody;
  };

  export class DeleteBoardError extends ApiError {
    declare readonly payload:
      | Declared<"invalidAuthHeaderErrorCode", InvalidAuthHeaderErrorCode>
      | Declared<"boardsResponse", BoardsResponse>
      | Declared<"boardsResponseDeleteBoard", BoardsResponseDeleteBoard>
      | Declared<"boardsResponse2", BoardsResponse>
      | Declared<"boardsResponseFilterPublicBoardsOneOf", BoardsResponseFilterPublicBoardsOneOf>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteBoardError> = [
      {
        on: 400,
        kind: "invalidAuthHeaderErrorCode",
        decode: { kind: "json", schema: invalidAuthHeaderErrorCodeSchema },
      },
      { on: 401, kind: "boardsResponse", decode: { kind: "json", schema: boardsResponseSchema } },
      {
        on: 403,
        kind: "boardsResponseDeleteBoard",
        decode: { kind: "json", schema: boardsResponseDeleteBoardSchema },
      },
      { on: 404, kind: "boardsResponse2", decode: { kind: "json", schema: boardsResponseSchema } },
      {
        on: 500,
        kind: "boardsResponseFilterPublicBoardsOneOf",
        decode: { kind: "json", schema: boardsResponseFilterPublicBoardsOneOfSchema },
      },
    ];
  }

  export type FilterPublicBoardsRequest = {
    /** Number of items to return in a request */
    first?: string;
    /** Cursor for pagination */
    after?: string;
    created?: SortTypeEnumVariantGbnowg;
    /** @default "10" */
    limit?: string;
    /** @default "1" */
    page?: string;
  };

  export class FilterPublicBoardsError extends ApiError {
    declare readonly payload:
      | Declared<"invalidAuthHeaderErrorCode", InvalidAuthHeaderErrorCode>
      | Declared<"boardsResponse", BoardsResponse>
      | Declared<"boardsResponseFilterPublicBoards", BoardsResponseFilterPublicBoards>
      | Declared<"boardsResponseFilterPublicBoardsOneOf", BoardsResponseFilterPublicBoardsOneOf>
      | Undeclared;

    static readonly errors: ErrorDecoders<FilterPublicBoardsError> = [
      {
        on: 400,
        kind: "invalidAuthHeaderErrorCode",
        decode: { kind: "json", schema: invalidAuthHeaderErrorCodeSchema },
      },
      { on: 401, kind: "boardsResponse", decode: { kind: "json", schema: boardsResponseSchema } },
      {
        on: 403,
        kind: "boardsResponseFilterPublicBoards",
        decode: { kind: "json", schema: boardsResponseFilterPublicBoardsSchema },
      },
      {
        on: 500,
        kind: "boardsResponseFilterPublicBoardsOneOf",
        decode: { kind: "json", schema: boardsResponseFilterPublicBoardsOneOfSchema },
      },
    ];
  }

  export type GetBoardByUrlRequest = {
    /** Url of the board */
    url: string;
  };

  export class GetBoardByUrlError extends ApiError {
    declare readonly payload:
      | Declared<"boardsResponseGetBoardByUrl", BoardsResponseGetBoardByUrl>
      | Declared<"boardsResponseFilterPublicBoardsOneOf", BoardsResponseFilterPublicBoardsOneOf>
      | Declared<"boardsResponseFilterPublicBoardsOneOf2", BoardsResponseFilterPublicBoardsOneOf>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetBoardByUrlError> = [
      {
        on: 403,
        kind: "boardsResponseGetBoardByUrl",
        decode: { kind: "json", schema: boardsResponseGetBoardByUrlSchema },
      },
      {
        on: 404,
        kind: "boardsResponseFilterPublicBoardsOneOf",
        decode: { kind: "json", schema: boardsResponseFilterPublicBoardsOneOfSchema },
      },
      {
        on: 500,
        kind: "boardsResponseFilterPublicBoardsOneOf2",
        decode: { kind: "json", schema: boardsResponseFilterPublicBoardsOneOfSchema },
      },
    ];
  }

  export type ListBoardsRequest = {
    created?: SortTypeEnumVariantGbnowg;
    /** @default "10" */
    limit?: string;
    /** @default "1" */
    page?: string;
  };

  export class ListBoardsError extends ApiError {
    declare readonly payload:
      | Declared<"boardsGetResponse", BoardsGetResponse>
      | Declared<"boardsGetResponseListBoards", BoardsGetResponseListBoards>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListBoardsError> = [
      { on: 403, kind: "boardsGetResponse", decode: { kind: "json", schema: boardsGetResponseSchema } },
      {
        on: 500,
        kind: "boardsGetResponseListBoards",
        decode: { kind: "json", schema: boardsGetResponseListBoardsSchema },
      },
    ];
  }

  export type UpdateBoardRequest = {
    body?: UpdateBoardRequestBody;
  };

  export class UpdateBoardError extends ApiError {
    declare readonly payload:
      | Declared<"invalidAuthHeaderErrorCode", InvalidAuthHeaderErrorCode>
      | Declared<"boardsResponse", BoardsResponse>
      | Declared<"boardsResponseFilterPublicBoards", BoardsResponseFilterPublicBoards>
      | Declared<"boardsResponse2", BoardsResponse>
      | Declared<"boardsResponseFilterPublicBoardsOneOf", BoardsResponseFilterPublicBoardsOneOf>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateBoardError> = [
      {
        on: 400,
        kind: "invalidAuthHeaderErrorCode",
        decode: { kind: "json", schema: invalidAuthHeaderErrorCodeSchema },
      },
      { on: 401, kind: "boardsResponse", decode: { kind: "json", schema: boardsResponseSchema } },
      {
        on: 403,
        kind: "boardsResponseFilterPublicBoards",
        decode: { kind: "json", schema: boardsResponseFilterPublicBoardsSchema },
      },
      { on: 404, kind: "boardsResponse2", decode: { kind: "json", schema: boardsResponseSchema } },
      {
        on: 500,
        kind: "boardsResponseFilterPublicBoardsOneOf",
        decode: { kind: "json", schema: boardsResponseFilterPublicBoardsOneOfSchema },
      },
    ];
  }
}
