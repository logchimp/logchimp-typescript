import { buildAuthSchemes, type AuthSchemes } from "./auth-schemes.js";
import type { ClientOptions } from "./client-options.js";
import { ApiError, type Declared, type Undeclared } from "./core/api-error.js";
import type { ApiPromise } from "./core/api-promise.js";
import type { RequestOptions } from "./core/api-request.js";
import { buildCoreClientOptions } from "./core/client-options.js";
import { RawClient } from "./core/raw-client.js";
import type { ErrorDecoders } from "./core/response-decoder.js";
import * as host from "./core/runtime-environment.js";
import * as s from "./core/validation/index.js";
import {
  invalidAuthHeaderErrorCodeSchema,
  type InvalidAuthHeaderErrorCode,
} from "./models/invalid-auth-header-error-code.js";
import {
  searchBoardResponseBodySchema,
  type SearchBoardResponseBody,
} from "./models/search-board-response-body.js";
import {
  boardsSearchResponseSearchBoardByNameOneOfSchema,
  type BoardsSearchResponseSearchBoardByNameOneOf,
} from "./models/unions/boards-search-response-search-board-by-name-one-of.js";
import {
  boardsSearchResponseSearchBoardByNameSchema,
  type BoardsSearchResponseSearchBoardByName,
} from "./models/unions/boards-search-response-search-board-by-name.js";
import {
  boardsSearchResponseSchema,
  type BoardsSearchResponse,
} from "./models/unions/boards-search-response.js";
import {
  userNotFoundErrorCodeSchema,
  type UserNotFoundErrorCode,
} from "./models/user-not-found-error-code.js";
import { Activity } from "./resources/activity.js";
import { Auth } from "./resources/auth.js";
import { Boards } from "./resources/boards.js";
import { Customers } from "./resources/customers.js";
import { MeApi } from "./resources/me-api.js";
import { Posts } from "./resources/posts.js";
import { Roadmaps } from "./resources/roadmaps.js";
import { Roles } from "./resources/roles.js";
import { Settings } from "./resources/settings.js";
import { Users } from "./resources/users.js";
import { VotesApi } from "./resources/votes-api.js";
import { buildServers, type Servers } from "./servers.js";

/**
 * "Meet a next-generation software turning feedback into a future roadmap. LogChimp makes every
 * customer voice count."
 *
 * Getting started and learn more:
 * * [Website](https://logchimp.app)
 * * [Documentation](https://docs.logchimp.app)
 * * [GitHub](https://github.com/logchimp/logchimp)
 */
export class LogChimpClient {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;
  #auth2?: Auth;
  #meApi?: MeApi;
  #users?: Users;
  #customers?: Customers;
  #posts?: Posts;
  #activity?: Activity;
  #boards?: Boards;
  #roadmaps?: Roadmaps;
  #roles?: Roles;
  #settings?: Settings;
  #votesApi?: VotesApi;

  constructor(options: ClientOptions = {}) {
    this.#rawClient = new RawClient({
      ...buildCoreClientOptions(options, "LOG_CHIMP_LOG"),
      defaultHeaders: [
        { name: "User-Agent", value: "LogChimpClient/0.7.1 TypeScript", schema: s.string() },
        { name: "X-APIMatic-Lang", value: "TypeScript", schema: s.string() },
        { name: "X-APIMatic-Package-Version", value: "0.7.1", schema: s.string() },
        { name: "X-APIMatic-Gen-Version", value: "4.0.0", schema: s.string() },
        { name: "X-APIMatic-OS", value: host.operatingSystem(), schema: s.optional(s.string()) },
        { name: "X-APIMatic-Runtime", value: host.runtimeDescription(), schema: s.optional(s.string()) },
      ],
      defaultQuery: [],
      defaultPathParams: [],
    });

    this.#servers = buildServers(options);

    this.#auth = buildAuthSchemes(options);
  }

  /**
   * Endpoints related to account authentication
   */
  get auth2(): Auth {
    return (this.#auth2 ??= new Auth(this.#rawClient, this.#servers, this.#auth));
  }

  /**
   * Endpoints related to authenticated user account information
   */
  get meApi(): MeApi {
    return (this.#meApi ??= new MeApi(this.#rawClient, this.#servers, this.#auth));
  }

  /**
   * We will be using "customer" tag for operations related to users.
   */
  get users(): Users {
    return (this.#users ??= new Users(this.#rawClient, this.#servers, this.#auth));
  }

  /**
   * Customers submit feedback and add upvotes.
   */
  get customers(): Customers {
    return (this.#customers ??= new Customers(this.#rawClient, this.#servers, this.#auth));
  }

  /**
   * Endpoints related to posts
   */
  get posts(): Posts {
    return (this.#posts ??= new Posts(this.#rawClient, this.#servers, this.#auth));
  }

  /**
   * Endpoints related to posts activity (including comments).
   */
  get activity(): Activity {
    return (this.#activity ??= new Activity(this.#rawClient, this.#servers, this.#auth));
  }

  /**
   * Endpoints related to boards
   */
  get boards(): Boards {
    return (this.#boards ??= new Boards(this.#rawClient, this.#servers, this.#auth));
  }

  /**
   * Endpoints related to roadmaps
   */
  get roadmaps(): Roadmaps {
    return (this.#roadmaps ??= new Roadmaps(this.#rawClient, this.#servers, this.#auth));
  }

  /**
   * Endpoints related to roles and permissions
   */
  get roles(): Roles {
    return (this.#roles ??= new Roles(this.#rawClient, this.#servers, this.#auth));
  }

  /**
   * Endpoints related to LogChimp settings
   */
  get settings(): Settings {
    return (this.#settings ??= new Settings(this.#rawClient, this.#servers, this.#auth));
  }

  get votesApi(): VotesApi {
    return (this.#votesApi ??= new VotesApi(this.#rawClient, this.#servers, this.#auth));
  }

  /**
   * Search boards by board name
   *
   * @remarks
   * Search boards by board name
   *
   * @returns OK
   *
   * @throws {@link LogChimpClient.SearchBoardByNameError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link LogChimpError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  searchBoardByName(
    request: LogChimpClient.SearchBoardByNameRequest,
    options?: RequestOptions,
  ): ApiPromise<SearchBoardResponseBody, LogChimpClient.SearchBoardByNameError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/boards/search/{name}"),
        auth: this.#auth.bearerAuth,
        pathParams: [{ name: "name", value: request.name, schema: s.string() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: searchBoardResponseBodySchema },
        errorFactory: LogChimpClient.SearchBoardByNameError,
      },
      options,
    );
  }

  /**
   * Service health check
   *
   * @remarks
   * Service heath check.
   *
   * @returns OK
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link LogChimpError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  serviceHealthCheck(options?: RequestOptions): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/api"),
        auth: this.#auth.bearerAuth,
        pathParams: [],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: ApiError,
      },
      options,
    );
  }
}

export namespace LogChimpClient {
  export type SearchBoardByNameRequest = {
    /** Name of the board */
    name: string;
  };

  export class SearchBoardByNameError extends ApiError {
    declare readonly payload:
      | Declared<"invalidAuthHeaderErrorCode", InvalidAuthHeaderErrorCode>
      | Declared<"boardsSearchResponse", BoardsSearchResponse>
      | Declared<"boardsSearchResponseSearchBoardByName", BoardsSearchResponseSearchBoardByName>
      | Declared<"userNotFoundErrorCode", UserNotFoundErrorCode>
      | Declared<"boardsSearchResponseSearchBoardByNameOneOf", BoardsSearchResponseSearchBoardByNameOneOf>
      | Undeclared;

    static readonly errors: ErrorDecoders<SearchBoardByNameError> = [
      {
        on: 400,
        kind: "invalidAuthHeaderErrorCode",
        decode: { kind: "json", schema: invalidAuthHeaderErrorCodeSchema },
      },
      { on: 401, kind: "boardsSearchResponse", decode: { kind: "json", schema: boardsSearchResponseSchema } },
      {
        on: 403,
        kind: "boardsSearchResponseSearchBoardByName",
        decode: { kind: "json", schema: boardsSearchResponseSearchBoardByNameSchema },
      },
      {
        on: 404,
        kind: "userNotFoundErrorCode",
        decode: { kind: "json", schema: userNotFoundErrorCodeSchema },
      },
      {
        on: 500,
        kind: "boardsSearchResponseSearchBoardByNameOneOf",
        decode: { kind: "json", schema: boardsSearchResponseSearchBoardByNameOneOfSchema },
      },
    ];
  }
}
