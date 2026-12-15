/**
 * Backwards-compatible shim over the APIMatic-generated client.
 *
 * This file is hand-written and is NOT generated. It keeps the public surface that shipped in
 * `@logchimp/sdk@0.0.2` (the Stainless build) and forwards every call to the equivalent method on
 * the new `LogchimpClient`. Think of each old method as a redirect: the old name stays valid, the
 * request is handed to the new method.
 *
 * The forwarding is intentionally thin. Only two things are translated:
 *  - the argument shape, because APIMatic wraps request bodies in `{ body }`; and
 *  - the old `posts.list` fields, which moved between query and body in the new spec.
 *
 * `.withResponse()` / `.asResponse()` are best-effort: the new engine does not expose the original
 * `Response` object, so a response is reconstructed from the parsed value, status and headers.
 */

import { LogchimpClient } from "../client.js";
import { ApiError } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import { ConnectionError, TimeoutError } from "../core/errors.js";
import type {
  AuthLoginParams,
  LegacyClientOptions,
  AuthSignupParams,
  BoardListParams,
  PostCreateParams,
  PostDeleteParams,
  PostListParams,
  PostRetrieveBySlugParams,
  RoadmapListParams,
  VoteAddParams,
  VoteRemoveParams,
} from "./types.js";
import * as Errors from "./error.js";

/* -------------------------------------------------------------------------------------------------
 * Promise compatibility
 * ----------------------------------------------------------------------------------------------- */

export type LegacyPromise<T> = Promise<T> & {
  asResponse(): Promise<Response>;
  withResponse(): Promise<{ data: T; response: Response }>;
};

/**
 * Converts a new SDK error to a legacy error.
 *
 * This maintains backwards compatibility: code catching `BadRequestError` from the v0.0.2 SDK
 * continues to work because we translate the new ApiError to the old error class hierarchy.
 */
function toLegacyError(error: unknown): never {
  // Handle the new SDK's ApiError
  if (error instanceof ApiError) {
    const payload =
      error.payload.kind === "undeclared"
        ? undefined
        : (error.payload.body as Record<string, unknown> | undefined);

    throw Errors.APIError.generate(error.status, payload, error.message, error.headers);
  }

  // Handle connection errors (no response received)
  if (error instanceof ConnectionError) {
    throw new Errors.APIConnectionError({ message: error.message, cause: error.cause as Error | undefined });
  }

  // Handle timeout errors
  if (error instanceof TimeoutError) {
    throw new Errors.APIConnectionTimeoutError({ message: error.message });
  }

  // Re-throw other errors as-is (e.g., ConfigurationError, EncodeError, etc.)
  throw error;
}

/**
 * Wraps a promise to catch new SDK errors and convert them to legacy errors.
 */
async function wrapLegacyError<T>(promise: Promise<T>): Promise<T> {
  try {
    return await promise;
  } catch (error) {
    return toLegacyError(error);
  }
}

/**
 * Adds the old `.withResponse()` / `.asResponse()` helpers to a new `ApiPromise`.
 *
 * The new engine only exposes the parsed value plus the status and headers, so the `Response` here
 * is rebuilt from those. It is good enough for `response.status` / `response.headers`; it is not
 * the original streaming response.
 *
 * Errors are translated from the new ApiError hierarchy to the legacy error classes.
 */
function withLegacyApi<T, E extends ApiError>(promise: ApiPromise<T, E>): LegacyPromise<T> {
  const legacyPromise = wrapLegacyError(promise) as unknown as LegacyPromise<T>;

  const toResponse = async (): Promise<Response> => {
    try {
      const result = await promise.asApiResult();
      if (!result.ok) {
        // Convert the error result to a legacy error by constructing an ApiError
        // and delegating to toLegacyError
        const apiError = new ApiError({
          method: result.method,
          uri: result.uri,
          status: result.status,
          headers: result.headers,
          payload: result.payload,
        });
        toLegacyError(apiError);
      }
      const body = result.value === undefined ? null : JSON.stringify(result.value);
      return new Response(body, { status: result.status, headers: result.headers });
    } catch (error) {
      toLegacyError(error);
    }
  };

  legacyPromise.asResponse = async () => wrapLegacyError(toResponse());
  legacyPromise.withResponse = async () => {
    const [data, response] = await wrapLegacyError(Promise.all([promise, toResponse()]));
    return { data, response };
  };

  return legacyPromise;
}

/* -------------------------------------------------------------------------------------------------
 * Resource shims
 * ----------------------------------------------------------------------------------------------- */

class LegacyAuth {
  constructor(private readonly client: LogchimpClient) {}

  login(body: AuthLoginParams, options?: RequestOptions) {
    return withLegacyApi(this.client.auth2.userSignin({ body }, options));
  }

  signup(body: AuthSignupParams, options?: RequestOptions) {
    return withLegacyApi(this.client.auth2.userSignup({ body }, options));
  }
}

class LegacyBoards {
  constructor(private readonly client: LogchimpClient) {}

  list(query: BoardListParams = {}, options?: RequestOptions) {
    // v0.0.2 used `GET /boards`; in the new client that endpoint is `filterPublicBoards`.
    // `listBoards` is a different route (`GET /boards/get`).
    return withLegacyApi(this.client.boards.filterPublicBoards(query, options));
  }
}

class LegacyPosts {
  constructor(private readonly client: LogchimpClient) {}

  create(body: PostCreateParams, options?: RequestOptions) {
    return withLegacyApi(this.client.posts.createPost({ body }, options));
  }

  /** v0.0.2 sent no body here; the new operation accepts an optional body, so forward an empty one. */
  update(options?: RequestOptions) {
    return withLegacyApi(this.client.posts.updatePost({}, options));
  }

  list(body: PostListParams, options?: RequestOptions) {
    const filterBody = {
      ...(body.boardId !== undefined ? { boardId: body.boardId } : {}),
      ...(body.roadmapId !== undefined ? { roadmapId: body.roadmapId } : {}),
      ...(body.page !== undefined ? { page: body.page } : {}),
      ...(body.limit !== undefined ? { limit: body.limit } : {}),
      ...(body.userId !== undefined ? { userId: body.userId } : {}),
    } as unknown as NonNullable<NonNullable<Parameters<LogchimpClient["posts"]["filterPosts"]>[0]>["body"]>;

    return withLegacyApi(this.client.posts.filterPosts({ created: body.created, body: filterBody }, options));
  }

  delete(body: PostDeleteParams, options?: RequestOptions) {
    return withLegacyApi(this.client.posts.deletePost({ body: { id: body.id } }, options));
  }

  retrieveBySlug(body: PostRetrieveBySlugParams, options?: RequestOptions) {
    const slugBody = {
      slug: body.slug,
      ...(body.userId !== undefined ? { userId: body.userId } : {}),
    } as unknown as NonNullable<NonNullable<Parameters<LogchimpClient["posts"]["postBySlug"]>[0]>["body"]>;

    return withLegacyApi(this.client.posts.postBySlug({ body: slugBody }, options));
  }
}

class LegacyRoadmaps {
  constructor(private readonly client: LogchimpClient) {}

  list(query: RoadmapListParams = {}, options?: RequestOptions) {
    return withLegacyApi(
      this.client.roadmaps.filterRoadmaps(
        {
          ...(query.after !== undefined ? { after: query.after } : {}),
          ...(query.first !== undefined ? { first: String(query.first) } : {}),
          ...(query.visibility !== undefined ? { visibility: query.visibility } : {}),
        },
        options,
      ),
    );
  }

  retrieveByURL(url: string, options?: RequestOptions) {
    return withLegacyApi(this.client.roadmaps.getRoadmapByUrl({ url }, options));
  }

  searchByName(name: string, options?: RequestOptions) {
    return withLegacyApi(this.client.roadmaps.searchRoadmaps({ name }, options));
  }
}

class LegacyVotes {
  constructor(private readonly client: LogchimpClient) {}

  add(body: VoteAddParams, options?: RequestOptions) {
    return withLegacyApi(this.client.votesApi.addVoteToPost({ body }, options));
  }

  remove(body: VoteRemoveParams, options?: RequestOptions) {
    return withLegacyApi(this.client.votesApi.removeVoteFromPost({ body }, options));
  }
}

/* -------------------------------------------------------------------------------------------------
 * Client
 * ----------------------------------------------------------------------------------------------- */

function readEnv(name: string): string | undefined {
  const value = globalThis.process?.env?.[name]?.trim();
  return value === undefined || value === "" ? undefined : value;
}

/**
 * Drop-in replacement for the v0.0.2 `Logchimp` client.
 *
 * ```ts
 * import Logchimp from "@logchimp/sdk";
 *
 * const client = new Logchimp({ apiKey: "..." });
 * await client.auth.login({ email, password });
 * await client.posts.create({ title: "Hello" });
 * ```
 */
export class Logchimp {
  readonly apiKey: string | undefined;
  readonly protocol: string;
  readonly hostWithPort: string;
  readonly baseURL: string;
  readonly timeout: number | undefined;
  readonly maxRetries: number | undefined;
  readonly fetchOptions: RequestInit | undefined;
  readonly logger: unknown;
  readonly logLevel: string | undefined;

  static LogchimpError: typeof Errors.LogchimpError;
  static APIError: typeof Errors.APIError;
  static APIConnectionError: typeof Errors.APIConnectionError;
  static APIConnectionTimeoutError: typeof Errors.APIConnectionTimeoutError;
  static APIUserAbortError: typeof Errors.APIUserAbortError;
  static NotFoundError: typeof Errors.NotFoundError;
  static ConflictError: typeof Errors.ConflictError;
  static RateLimitError: typeof Errors.RateLimitError;
  static BadRequestError: typeof Errors.BadRequestError;
  static AuthenticationError: typeof Errors.AuthenticationError;
  static InternalServerError: typeof Errors.InternalServerError;
  static PermissionDeniedError: typeof Errors.PermissionDeniedError;
  static UnprocessableEntityError: typeof Errors.UnprocessableEntityError;

  readonly auth: LegacyAuth;
  readonly boards: LegacyBoards;
  readonly posts: LegacyPosts;
  readonly roadmaps: LegacyRoadmaps;
  readonly votes: LegacyVotes;

  readonly #client: LogchimpClient;
  readonly #options: LegacyClientOptions;

  constructor(options: LegacyClientOptions = {}) {
    const apiKey = options.apiKey ?? readEnv("LOGCHIMP_API_KEY");
    const protocol = options.protocol ?? readEnv("LOGCHIMP_PROTOCOL") ?? "http";
    const hostWithPort = options.hostWithPort ?? readEnv("LOGCHIMP_HOST_WITH_PORT") ?? "localhost:8000";
    const baseURL = options.baseURL ?? readEnv("LOGCHIMP_BASE_URL") ?? `${protocol}://${hostWithPort}/api/v1`;

    this.apiKey = apiKey;
    this.protocol = protocol;
    this.hostWithPort = hostWithPort;
    this.baseURL = baseURL;
    this.timeout = options.timeout;
    this.maxRetries = options.maxRetries;
    this.fetchOptions = options.fetchOptions;
    this.logger = options.logger;
    this.logLevel = options.logLevel;
    this.#options = options;

    this.#client = new LogchimpClient({
      ...(apiKey !== undefined ? { bearerAuth: apiKey } : {}),
      serverOptions: { baseUrl: baseURL, protocol, hostWithPort },
      retry: {
        ...(options.timeout !== undefined ? { timeout: options.timeout } : {}),
        ...(options.maxRetries !== undefined ? { maxRetries: options.maxRetries } : {}),
      },
      ...(options.fetch !== undefined ? { fetch: options.fetch } : {}),
      logging: {
        ...(options.logger !== undefined ? { logger: options.logger as never } : {}),
        ...(options.logLevel !== undefined ? { level: options.logLevel as never } : {}),
      },
    });

    this.auth = new LegacyAuth(this.#client);
    this.boards = new LegacyBoards(this.#client);
    this.posts = new LegacyPosts(this.#client);
    this.roadmaps = new LegacyRoadmaps(this.#client);
    this.votes = new LegacyVotes(this.#client);
  }

  /** Re-create the client with some options overridden, as the v0.0.2 client did. */
  withOptions(options: Partial<LegacyClientOptions>): Logchimp {
    return new Logchimp({ ...this.#options, ...options });
  }
}

export default Logchimp;
