import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import { noneAuth, orAnonymous } from "../core/auth/schemes.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  createRoadmapRequestBodySchema,
  type CreateRoadmapRequestBody,
} from "../models/create-roadmap-request-body.js";
import {
  createRoadmapResponseBodySchema,
  type CreateRoadmapResponseBody,
} from "../models/create-roadmap-response-body.js";
import {
  deleteRoadmapRequestBodySchema,
  type DeleteRoadmapRequestBody,
} from "../models/delete-roadmap-request-body.js";
import { filterVisibilityEnumSchema, type FilterVisibilityEnum } from "../models/filter-visibility-enum.js";
import {
  getFilterRoadmapsResponseBodySchema,
  type GetFilterRoadmapsResponseBody,
} from "../models/get-filter-roadmaps-response-body.js";
import {
  getRoadmapByUrlResponseBodySchema,
  type GetRoadmapByUrlResponseBody,
} from "../models/get-roadmap-by-url-response-body.js";
import {
  internalServerErrorCodeSchema,
  type InternalServerErrorCode,
} from "../models/internal-server-error-code.js";
import {
  invalidAuthHeaderErrorCodeSchema,
  type InvalidAuthHeaderErrorCode,
} from "../models/invalid-auth-header-error-code.js";
import {
  notEnoughPermissionErrorCodeSchema,
  type NotEnoughPermissionErrorCode,
} from "../models/not-enough-permission-error-code.js";
import {
  roadmaps400ErrorFilterRoadmapsSchema,
  type Roadmaps400ErrorFilterRoadmaps,
} from "../models/roadmaps400-error-filter-roadmaps.js";
import {
  searchRoadmapResponseBodySchema,
  type SearchRoadmapResponseBody,
} from "../models/search-roadmap-response-body.js";
import {
  sortRoadmapRequestBodySchema,
  type SortRoadmapRequestBody,
} from "../models/sort-roadmap-request-body.js";
import {
  roadmapsResponseCreateRoadmapOneOfOfInternalServerErrorCodeOrLicenseGuardErrorCodeSchema,
  type RoadmapsResponseCreateRoadmapOneOfOfInternalServerErrorCodeOrLicenseGuardErrorCode,
} from "../models/unions/roadmaps-response-create-roadmap-one-of-of-internal-server-error-code-or-license-guard-error-code.js";
import {
  roadmapsResponseCreateRoadmapOneOfSchema,
  type RoadmapsResponseCreateRoadmapOneOf,
} from "../models/unions/roadmaps-response-create-roadmap-one-of.js";
import {
  roadmapsResponseCreateRoadmapSchema,
  type RoadmapsResponseCreateRoadmap,
} from "../models/unions/roadmaps-response-create-roadmap.js";
import { roadmapsResponseSchema, type RoadmapsResponse } from "../models/unions/roadmaps-response.js";
import {
  roadmapsSortResponseSortRoadmapOneOfSchema,
  type RoadmapsSortResponseSortRoadmapOneOf,
} from "../models/unions/roadmaps-sort-response-sort-roadmap-one-of.js";
import {
  roadmapsSortResponseSortRoadmapSchema,
  type RoadmapsSortResponseSortRoadmap,
} from "../models/unions/roadmaps-sort-response-sort-roadmap.js";
import {
  roadmapsSortResponseSchema,
  type RoadmapsSortResponse,
} from "../models/unions/roadmaps-sort-response.js";
import {
  updateRoadmapRequestBodySchema,
  type UpdateRoadmapRequestBody,
} from "../models/update-roadmap-request-body.js";
import {
  updateRoadmapResponseBodySchema,
  type UpdateRoadmapResponseBody,
} from "../models/update-roadmap-response-body.js";
import {
  userNotFoundErrorCodeSchema,
  type UserNotFoundErrorCode,
} from "../models/user-not-found-error-code.js";
import type { Servers } from "../servers.js";

/**
 * Endpoints related to roadmaps
 */
export class Roadmaps {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Create roadmap
   *
   * @remarks
   * Create roadmap
   *
   * @returns OK
   *
   * @throws {@link Roadmaps.CreateRoadmapError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link LogChimpError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  createRoadmap(
    request: Roadmaps.CreateRoadmapRequest = {},
    options?: RequestOptions,
  ): ApiPromise<CreateRoadmapResponseBody, Roadmaps.CreateRoadmapError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/roadmaps"),
        auth: this.#auth.bearerAuth,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => createRoadmapRequestBodySchema)),
        },
      },
      {
        success: { kind: "json", schema: createRoadmapResponseBodySchema },
        errorFactory: Roadmaps.CreateRoadmapError,
      },
      options,
    );
  }

  /**
   * Delete roadmap
   *
   * @remarks
   * Delete roadmap
   *
   * @returns No content
   *
   * @throws {@link Roadmaps.DeleteRoadmapError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link LogChimpError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteRoadmap(
    request: Roadmaps.DeleteRoadmapRequest = {},
    options?: RequestOptions,
  ): ApiPromise<undefined, Roadmaps.DeleteRoadmapError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default("/roadmaps"),
        auth: this.#auth.bearerAuth,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => deleteRoadmapRequestBodySchema)),
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: Roadmaps.DeleteRoadmapError,
      },
      options,
    );
  }

  /**
   * Filter roadmaps
   *
   * @remarks
   * Get filter roadmaps
   *
   * @returns OK
   *
   * @throws {@link Roadmaps.FilterRoadmapsError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link LogChimpError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  filterRoadmaps(
    request: Roadmaps.FilterRoadmapsRequest = {},
    options?: RequestOptions,
  ): ApiPromise<GetFilterRoadmapsResponseBody, Roadmaps.FilterRoadmapsError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/roadmaps"),
        auth: orAnonymous(this.#auth.bearerAuth),
        pathParams: [],
        query: [
          { name: "first", value: request.first, schema: s.optional(s.string()) },
          { name: "after", value: request.after, schema: s.optional(s.string()) },
          {
            name: "visibility",
            value: request.visibility,
            schema: s.optional(s.array(s.lazy(() => filterVisibilityEnumSchema))),
          },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: getFilterRoadmapsResponseBodySchema },
        errorFactory: Roadmaps.FilterRoadmapsError,
      },
      options,
    );
  }

  /**
   * Roadmap by Url
   *
   * @remarks
   * Get roadmap by Url
   *
   * @returns OK
   *
   * @throws {@link Roadmaps.GetRoadmapByUrlError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link LogChimpError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getRoadmapByUrl(
    request: Roadmaps.GetRoadmapByUrlRequest,
    options?: RequestOptions,
  ): ApiPromise<GetRoadmapByUrlResponseBody, Roadmaps.GetRoadmapByUrlError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/roadmaps/{url}"),
        auth: noneAuth,
        pathParams: [{ name: "url", value: request.url, schema: s.string() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: getRoadmapByUrlResponseBodySchema },
        errorFactory: Roadmaps.GetRoadmapByUrlError,
      },
      options,
    );
  }

  /**
   * Search roadmaps by name
   *
   * @remarks
   * Search roadmaps by name
   *
   * @returns OK
   *
   * @throws {@link Roadmaps.SearchRoadmapsError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link LogChimpError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  searchRoadmaps(
    request: Roadmaps.SearchRoadmapsRequest,
    options?: RequestOptions,
  ): ApiPromise<SearchRoadmapResponseBody, Roadmaps.SearchRoadmapsError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/roadmaps/search/{name}"),
        auth: this.#auth.bearerAuth,
        pathParams: [{ name: "name", value: request.name, schema: s.string() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: searchRoadmapResponseBodySchema },
        errorFactory: Roadmaps.SearchRoadmapsError,
      },
      options,
    );
  }

  /**
   * Sort roadmap
   *
   * @remarks
   * Sort roadmap by changing the order in which they display on the LogChimp site.
   *
   * @returns Accepted
   *
   * @throws {@link Roadmaps.SortRoadmapError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link LogChimpError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  sortRoadmap(
    request: Roadmaps.SortRoadmapRequest = {},
    options?: RequestOptions,
  ): ApiPromise<undefined, Roadmaps.SortRoadmapError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/roadmaps/sort"),
        auth: this.#auth.bearerAuth,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => sortRoadmapRequestBodySchema)),
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: Roadmaps.SortRoadmapError,
      },
      options,
    );
  }

  /**
   * Update roadmap
   *
   * @remarks
   * Update roadmap
   *
   * @returns OK
   *
   * @throws {@link Roadmaps.UpdateRoadmapError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link LogChimpError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  updateRoadmap(
    request: Roadmaps.UpdateRoadmapRequest = {},
    options?: RequestOptions,
  ): ApiPromise<UpdateRoadmapResponseBody, Roadmaps.UpdateRoadmapError> {
    return this.#rawClient.execute(
      {
        method: "PATCH",
        urlTemplate: this.#servers.default("/roadmaps"),
        auth: this.#auth.bearerAuth,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => updateRoadmapRequestBodySchema)),
        },
      },
      {
        success: { kind: "json", schema: updateRoadmapResponseBodySchema },
        errorFactory: Roadmaps.UpdateRoadmapError,
      },
      options,
    );
  }
}

export namespace Roadmaps {
  export type CreateRoadmapRequest = {
    body?: CreateRoadmapRequestBody;
  };

  export class CreateRoadmapError extends ApiError {
    declare readonly payload:
      | Declared<"invalidAuthHeaderErrorCode", InvalidAuthHeaderErrorCode>
      | Declared<"roadmapsResponseCreateRoadmap", RoadmapsResponseCreateRoadmap>
      | Declared<"roadmapsResponseCreateRoadmapOneOf", RoadmapsResponseCreateRoadmapOneOf>
      | Declared<"userNotFoundErrorCode", UserNotFoundErrorCode>
      | Declared<
          "roadmapsResponseCreateRoadmapOneOfOfInternalServerErrorCodeOrLicenseGuardErrorCode",
          RoadmapsResponseCreateRoadmapOneOfOfInternalServerErrorCodeOrLicenseGuardErrorCode
        >
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateRoadmapError> = [
      {
        on: 400,
        kind: "invalidAuthHeaderErrorCode",
        decode: { kind: "json", schema: invalidAuthHeaderErrorCodeSchema },
      },
      {
        on: 401,
        kind: "roadmapsResponseCreateRoadmap",
        decode: { kind: "json", schema: roadmapsResponseCreateRoadmapSchema },
      },
      {
        on: 403,
        kind: "roadmapsResponseCreateRoadmapOneOf",
        decode: { kind: "json", schema: roadmapsResponseCreateRoadmapOneOfSchema },
      },
      {
        on: 404,
        kind: "userNotFoundErrorCode",
        decode: { kind: "json", schema: userNotFoundErrorCodeSchema },
      },
      {
        on: 500,
        kind: "roadmapsResponseCreateRoadmapOneOfOfInternalServerErrorCodeOrLicenseGuardErrorCode",
        decode: {
          kind: "json",
          schema: roadmapsResponseCreateRoadmapOneOfOfInternalServerErrorCodeOrLicenseGuardErrorCodeSchema,
        },
      },
    ];
  }

  export type DeleteRoadmapRequest = {
    body?: DeleteRoadmapRequestBody;
  };

  export class DeleteRoadmapError extends ApiError {
    declare readonly payload:
      | Declared<"invalidAuthHeaderErrorCode", InvalidAuthHeaderErrorCode>
      | Declared<"roadmapsResponseCreateRoadmap", RoadmapsResponseCreateRoadmap>
      | Declared<"roadmapsResponseCreateRoadmapOneOf", RoadmapsResponseCreateRoadmapOneOf>
      | Declared<"userNotFoundErrorCode", UserNotFoundErrorCode>
      | Declared<
          "roadmapsResponseCreateRoadmapOneOfOfInternalServerErrorCodeOrLicenseGuardErrorCode",
          RoadmapsResponseCreateRoadmapOneOfOfInternalServerErrorCodeOrLicenseGuardErrorCode
        >
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteRoadmapError> = [
      {
        on: 400,
        kind: "invalidAuthHeaderErrorCode",
        decode: { kind: "json", schema: invalidAuthHeaderErrorCodeSchema },
      },
      {
        on: 401,
        kind: "roadmapsResponseCreateRoadmap",
        decode: { kind: "json", schema: roadmapsResponseCreateRoadmapSchema },
      },
      {
        on: 403,
        kind: "roadmapsResponseCreateRoadmapOneOf",
        decode: { kind: "json", schema: roadmapsResponseCreateRoadmapOneOfSchema },
      },
      {
        on: 404,
        kind: "userNotFoundErrorCode",
        decode: { kind: "json", schema: userNotFoundErrorCodeSchema },
      },
      {
        on: 500,
        kind: "roadmapsResponseCreateRoadmapOneOfOfInternalServerErrorCodeOrLicenseGuardErrorCode",
        decode: {
          kind: "json",
          schema: roadmapsResponseCreateRoadmapOneOfOfInternalServerErrorCodeOrLicenseGuardErrorCodeSchema,
        },
      },
    ];
  }

  export type FilterRoadmapsRequest = {
    /** Number of items to return in a request */
    first?: string;
    /** Cursor for pagination */
    after?: string;
    visibility?: FilterVisibilityEnum[];
  };

  export class FilterRoadmapsError extends ApiError {
    declare readonly payload:
      | Declared<"roadmaps400ErrorFilterRoadmaps", Roadmaps400ErrorFilterRoadmaps>
      | Declared<"roadmapsResponse", RoadmapsResponse>
      | Declared<"internalServerErrorCode", InternalServerErrorCode>
      | Undeclared;

    static readonly errors: ErrorDecoders<FilterRoadmapsError> = [
      {
        on: 400,
        kind: "roadmaps400ErrorFilterRoadmaps",
        decode: { kind: "json", schema: roadmaps400ErrorFilterRoadmapsSchema },
      },
      { on: 403, kind: "roadmapsResponse", decode: { kind: "json", schema: roadmapsResponseSchema } },
      {
        on: 500,
        kind: "internalServerErrorCode",
        decode: { kind: "json", schema: internalServerErrorCodeSchema },
      },
    ];
  }

  export type GetRoadmapByUrlRequest = {
    /** Url of the roadmap */
    url: string;
  };

  export class GetRoadmapByUrlError extends ApiError {
    declare readonly payload:
      | Declared<"roadmapsResponse", RoadmapsResponse>
      | Declared<
          "roadmapsResponseCreateRoadmapOneOfOfInternalServerErrorCodeOrLicenseGuardErrorCode",
          RoadmapsResponseCreateRoadmapOneOfOfInternalServerErrorCodeOrLicenseGuardErrorCode
        >
      | Declared<"internalServerErrorCode", InternalServerErrorCode>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetRoadmapByUrlError> = [
      { on: 403, kind: "roadmapsResponse", decode: { kind: "json", schema: roadmapsResponseSchema } },
      {
        on: 404,
        kind: "roadmapsResponseCreateRoadmapOneOfOfInternalServerErrorCodeOrLicenseGuardErrorCode",
        decode: {
          kind: "json",
          schema: roadmapsResponseCreateRoadmapOneOfOfInternalServerErrorCodeOrLicenseGuardErrorCodeSchema,
        },
      },
      {
        on: 500,
        kind: "internalServerErrorCode",
        decode: { kind: "json", schema: internalServerErrorCodeSchema },
      },
    ];
  }

  export type SearchRoadmapsRequest = {
    /** Name of the roadmap */
    name: string;
  };

  export class SearchRoadmapsError extends ApiError {
    declare readonly payload:
      | Declared<"notEnoughPermissionErrorCode", NotEnoughPermissionErrorCode>
      | Declared<"userNotFoundErrorCode", UserNotFoundErrorCode>
      | Declared<"internalServerErrorCode", InternalServerErrorCode>
      | Undeclared;

    static readonly errors: ErrorDecoders<SearchRoadmapsError> = [
      {
        on: 403,
        kind: "notEnoughPermissionErrorCode",
        decode: { kind: "json", schema: notEnoughPermissionErrorCodeSchema },
      },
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

  export type SortRoadmapRequest = {
    body?: SortRoadmapRequestBody;
  };

  export class SortRoadmapError extends ApiError {
    declare readonly payload:
      | Declared<"invalidAuthHeaderErrorCode", InvalidAuthHeaderErrorCode>
      | Declared<"roadmapsSortResponse", RoadmapsSortResponse>
      | Declared<"roadmapsSortResponseSortRoadmap", RoadmapsSortResponseSortRoadmap>
      | Declared<"userNotFoundErrorCode", UserNotFoundErrorCode>
      | Declared<"roadmapsSortResponseSortRoadmapOneOf", RoadmapsSortResponseSortRoadmapOneOf>
      | Undeclared;

    static readonly errors: ErrorDecoders<SortRoadmapError> = [
      {
        on: 400,
        kind: "invalidAuthHeaderErrorCode",
        decode: { kind: "json", schema: invalidAuthHeaderErrorCodeSchema },
      },
      { on: 401, kind: "roadmapsSortResponse", decode: { kind: "json", schema: roadmapsSortResponseSchema } },
      {
        on: 403,
        kind: "roadmapsSortResponseSortRoadmap",
        decode: { kind: "json", schema: roadmapsSortResponseSortRoadmapSchema },
      },
      {
        on: 404,
        kind: "userNotFoundErrorCode",
        decode: { kind: "json", schema: userNotFoundErrorCodeSchema },
      },
      {
        on: 500,
        kind: "roadmapsSortResponseSortRoadmapOneOf",
        decode: { kind: "json", schema: roadmapsSortResponseSortRoadmapOneOfSchema },
      },
    ];
  }

  export type UpdateRoadmapRequest = {
    body?: UpdateRoadmapRequestBody;
  };

  export class UpdateRoadmapError extends ApiError {
    declare readonly payload:
      | Declared<"invalidAuthHeaderErrorCode", InvalidAuthHeaderErrorCode>
      | Declared<"roadmapsResponseCreateRoadmap", RoadmapsResponseCreateRoadmap>
      | Declared<"roadmapsResponseCreateRoadmapOneOf", RoadmapsResponseCreateRoadmapOneOf>
      | Declared<"userNotFoundErrorCode", UserNotFoundErrorCode>
      | Declared<
          "roadmapsResponseCreateRoadmapOneOfOfInternalServerErrorCodeOrLicenseGuardErrorCode",
          RoadmapsResponseCreateRoadmapOneOfOfInternalServerErrorCodeOrLicenseGuardErrorCode
        >
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateRoadmapError> = [
      {
        on: 400,
        kind: "invalidAuthHeaderErrorCode",
        decode: { kind: "json", schema: invalidAuthHeaderErrorCodeSchema },
      },
      {
        on: 401,
        kind: "roadmapsResponseCreateRoadmap",
        decode: { kind: "json", schema: roadmapsResponseCreateRoadmapSchema },
      },
      {
        on: 403,
        kind: "roadmapsResponseCreateRoadmapOneOf",
        decode: { kind: "json", schema: roadmapsResponseCreateRoadmapOneOfSchema },
      },
      {
        on: 404,
        kind: "userNotFoundErrorCode",
        decode: { kind: "json", schema: userNotFoundErrorCodeSchema },
      },
      {
        on: 500,
        kind: "roadmapsResponseCreateRoadmapOneOfOfInternalServerErrorCodeOrLicenseGuardErrorCode",
        decode: {
          kind: "json",
          schema: roadmapsResponseCreateRoadmapOneOfOfInternalServerErrorCodeOrLicenseGuardErrorCodeSchema,
        },
      },
    ];
  }
}
