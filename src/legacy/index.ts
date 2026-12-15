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

export * from "./error.js";

/* -------------------------------------------------------------------------------------------------
 * Promise compatibility
 * ----------------------------------------------------------------------------------------------- */

export type LegacyPromise<T> = Promise<T> & {
  asResponse(): Promise<Response>;
  withResponse(): Promise<{ data: T; response: Response }>;
};

/**
 * Per-call options in the v0.0.2 (Stainless) shape.
 *
 * The new engine's {@link RequestOptions} has no `path` / `method`, but the old SDK let a caller
 * override the request's path (and method) per call — the generated API-resource tests rely on it,
 * passing `{ path: "/_unknown_path" }` to force a 404. The shim translates those two fields into a
 * `beforeRequest` hook (see {@link toRequestOptions}) instead of silently dropping them.
 */
export type LegacyRequestOptions = RequestOptions & {
  /** Replaces the operation's path, resolved against the client's `baseURL`. */
  path?: string | undefined;
  /** Replaces the operation's HTTP method. */
  method?: string | undefined;
};

/**
 * Translates legacy options to the new engine's options.
 *
 * A `path` override is applied relative to `baseURL` (the old SDK dialled `baseURL + path`), and
 * the original query string is kept, so `boards.list(params, { path: "/_unknown_path" })` hits
 * `<baseURL>/_unknown_path` with `params` still attached.
 */
function toRequestOptions(
  options: LegacyRequestOptions | undefined,
  baseURL: string,
): RequestOptions | undefined {
  if (options === undefined) return undefined;
  const { path, method, ...rest } = options;
  if (path === undefined && method === undefined) return options;

  const overridePathAndMethod = (request: Request): Request => {
    const url = new URL(request.url);
    if (path !== undefined) {
      if (/^https?:\/\//i.test(path)) {
        const absolute = new URL(path);
        url.protocol = absolute.protocol;
        url.host = absolute.host;
        url.pathname = absolute.pathname;
      } else {
        const base = new URL(baseURL);
        url.protocol = base.protocol;
        url.host = base.host;
        url.pathname = `${base.pathname.replace(/\/+$/, "")}/${path.replace(/^\/+/, "")}`;
      }
    }
    const rewritten = new Request(url, request);
    return method === undefined ? rewritten : new Request(rewritten, { method: method.toUpperCase() });
  };

  return {
    ...rest,
    hooks: {
      ...rest.hooks,
      beforeRequest: [...(rest.hooks?.beforeRequest ?? []), overridePathAndMethod],
    },
  };
}

/**
 * Converts a new SDK error to a legacy error.
 *
 * This maintains backwards compatibility: code catching `BadRequestError` from the v0.0.2 SDK
 * continues to work because we translate the new ApiError to the old error class hierarchy.
 */
function toLegacyError(error: unknown): never {
  // Handle the new SDK's ApiError
  if (error instanceof ApiError) {
    // On the base ApiError `payload.kind` is a plain string, so comparing it to "undeclared"
    // does not narrow; `"body" in payload` is the discriminant that does (see core/api-error.ts).
    const payload =
      "body" in error.payload ? (error.payload.body as Record<string, unknown> | undefined) : undefined;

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

  // Memoised, as in the v0.0.2 APIPromise: `asResponse()` and `withResponse()` hand back the
  // *same* Response instance, so `withResponse().response === (await asResponse())` holds.
  let responsePromise: Promise<Response> | undefined;
  const toResponse = (): Promise<Response> => {
    responsePromise ??= (async (): Promise<Response> => {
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
    })();
    return responsePromise;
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
  constructor(
    private readonly client: LogchimpClient,
    private readonly baseURL: string,
  ) {}

  login(body: AuthLoginParams, options?: LegacyRequestOptions) {
    return withLegacyApi(this.client.auth2.userSignin({ body }, toRequestOptions(options, this.baseURL)));
  }

  signup(body: AuthSignupParams, options?: LegacyRequestOptions) {
    return withLegacyApi(this.client.auth2.userSignup({ body }, toRequestOptions(options, this.baseURL)));
  }
}

class LegacyBoards {
  constructor(
    private readonly client: LogchimpClient,
    private readonly baseURL: string,
  ) {}

  list(query: BoardListParams = {}, options?: LegacyRequestOptions) {
    // v0.0.2 used `GET /boards`; in the new client that endpoint is `filterPublicBoards`.
    // `listBoards` is a different route (`GET /boards/get`).
    return withLegacyApi(
      this.client.boards.filterPublicBoards(query, toRequestOptions(options, this.baseURL)),
    );
  }
}

class LegacyPosts {
  constructor(
    private readonly client: LogchimpClient,
    private readonly baseURL: string,
  ) {}

  create(body: PostCreateParams, options?: LegacyRequestOptions) {
    return withLegacyApi(this.client.posts.createPost({ body }, toRequestOptions(options, this.baseURL)));
  }

  /** v0.0.2 sent no body here; the new operation accepts an optional body, so forward an empty one. */
  update(options?: LegacyRequestOptions) {
    return withLegacyApi(this.client.posts.updatePost({}, toRequestOptions(options, this.baseURL)));
  }

  list(body: PostListParams, options?: LegacyRequestOptions) {
    const filterBody = {
      ...(body.boardId !== undefined ? { boardId: body.boardId } : {}),
      ...(body.roadmapId !== undefined ? { roadmapId: body.roadmapId } : {}),
      ...(body.page !== undefined ? { page: body.page } : {}),
      ...(body.limit !== undefined ? { limit: body.limit } : {}),
      ...(body.userId !== undefined ? { userId: body.userId } : {}),
    } as unknown as NonNullable<NonNullable<Parameters<LogchimpClient["posts"]["filterPosts"]>[0]>["body"]>;

    return withLegacyApi(
      this.client.posts.filterPosts(
        { created: body.created, body: filterBody },
        toRequestOptions(options, this.baseURL),
      ),
    );
  }

  delete(body: PostDeleteParams, options?: LegacyRequestOptions) {
    return withLegacyApi(
      this.client.posts.deletePost({ body: { id: body.id } }, toRequestOptions(options, this.baseURL)),
    );
  }

  retrieveBySlug(body: PostRetrieveBySlugParams, options?: LegacyRequestOptions) {
    const slugBody = {
      slug: body.slug,
      ...(body.userId !== undefined ? { userId: body.userId } : {}),
    } as unknown as NonNullable<NonNullable<Parameters<LogchimpClient["posts"]["postBySlug"]>[0]>["body"]>;

    return withLegacyApi(
      this.client.posts.postBySlug({ body: slugBody }, toRequestOptions(options, this.baseURL)),
    );
  }
}

class LegacyRoadmaps {
  constructor(
    private readonly client: LogchimpClient,
    private readonly baseURL: string,
  ) {}

  list(query: RoadmapListParams = {}, options?: LegacyRequestOptions) {
    return withLegacyApi(
      this.client.roadmaps.filterRoadmaps(
        {
          ...(query.after !== undefined ? { after: query.after } : {}),
          ...(query.first !== undefined ? { first: String(query.first) } : {}),
          ...(query.visibility !== undefined ? { visibility: query.visibility } : {}),
        },
        toRequestOptions(options, this.baseURL),
      ),
    );
  }

  retrieveByURL(url: string, options?: LegacyRequestOptions) {
    return withLegacyApi(
      this.client.roadmaps.getRoadmapByUrl({ url }, toRequestOptions(options, this.baseURL)),
    );
  }

  searchByName(name: string, options?: LegacyRequestOptions) {
    return withLegacyApi(
      this.client.roadmaps.searchRoadmaps({ name }, toRequestOptions(options, this.baseURL)),
    );
  }
}

class LegacyVotes {
  constructor(
    private readonly client: LogchimpClient,
    private readonly baseURL: string,
  ) {}

  add(body: VoteAddParams, options?: LegacyRequestOptions) {
    return withLegacyApi(
      this.client.votesApi.addVoteToPost({ body }, toRequestOptions(options, this.baseURL)),
    );
  }

  remove(body: VoteRemoveParams, options?: LegacyRequestOptions) {
    return withLegacyApi(
      this.client.votesApi.removeVoteFromPost({ body }, toRequestOptions(options, this.baseURL)),
    );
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

  // These must be *assigned*, not just declared: a bare `static X: typeof X;` is a type-only
  // declaration that is erased at runtime, leaving `Logchimp.NotFoundError === undefined` even
  // though the classes exist in `./error.js`.
  static LogchimpError = Errors.LogchimpError;
  static APIError = Errors.APIError;
  static APIConnectionError = Errors.APIConnectionError;
  static APIConnectionTimeoutError = Errors.APIConnectionTimeoutError;
  static APIUserAbortError = Errors.APIUserAbortError;
  static NotFoundError = Errors.NotFoundError;
  static ConflictError = Errors.ConflictError;
  static RateLimitError = Errors.RateLimitError;
  static BadRequestError = Errors.BadRequestError;
  static AuthenticationError = Errors.AuthenticationError;
  static InternalServerError = Errors.InternalServerError;
  static PermissionDeniedError = Errors.PermissionDeniedError;
  static UnprocessableEntityError = Errors.UnprocessableEntityError;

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

    this.auth = new LegacyAuth(this.#client, baseURL);
    this.boards = new LegacyBoards(this.#client, baseURL);
    this.posts = new LegacyPosts(this.#client, baseURL);
    this.roadmaps = new LegacyRoadmaps(this.#client, baseURL);
    this.votes = new LegacyVotes(this.#client, baseURL);
  }

  /** Re-create the client with some options overridden, as the v0.0.2 client did. */
  withOptions(options: Partial<LegacyClientOptions>): Logchimp {
    return new Logchimp({ ...this.#options, ...options });
  }
}

export default Logchimp;
