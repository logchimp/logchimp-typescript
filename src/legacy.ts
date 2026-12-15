/**
 * Backwards-compatible facade over the APIMatic-generated client.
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

import { LogchimpClient } from "./client.js";
import type { ApiError } from "./core/api-error.js";
import type { ApiPromise } from "./core/api-promise.js";
import type { RequestOptions } from "./core/api-request.js";

/* -------------------------------------------------------------------------------------------------
 * Legacy option and parameter types (kept structurally identical to v0.0.2)
 * ----------------------------------------------------------------------------------------------- */

export interface LegacyClientOptions {
  apiKey?: string | undefined;
  protocol?: string | undefined;
  hostWithPort?: string | undefined;
  baseURL?: string | null | undefined;
  timeout?: number | undefined;
  fetchOptions?: RequestInit | undefined;
  fetch?: typeof fetch | undefined;
  maxRetries?: number | undefined;
  defaultHeaders?: ConstructorParameters<typeof Headers>[0] | undefined;
  defaultQuery?: Record<string, string | undefined> | undefined;
  logLevel?: string | undefined;
  logger?: unknown;
}

export interface AuthLoginParams {
  email: string;
  password: string;
}

export interface AuthSignupParams {
  email: string;
  password: string;
}

export interface SetupCreateParams {
  email: string;
  password: string;
  name?: string;
  siteTitle?: string;
}

export interface BoardListParams {
  created?: string;
  limit?: string;
  page?: string;
}

export interface PostCreateParams {
  title: string;
  boardId?: string;
  contentMarkdown?: string;
  roadmapId?: string;
}

export interface PostListParams {
  created: string;
  page: number;
  boardId?: Array<string>;
  limit?: number;
  roadmapId?: string;
  /** @deprecated */
  userId?: string;
}

export interface PostDeleteParams {
  id: string;
}

export interface PostRetrieveBySlugParams {
  slug: string;
  userId?: string;
}

export interface RoadmapListParams {
  after?: string;
  first?: number;
  visibility?: Array<"public" | "private">;
}

export interface VoteAddParams {
  postId: string;
}

export interface VoteRemoveParams {
  postId: string;
}

export interface AuthUser {
  authToken?: string;
  avatar?: string;
  email?: string;
  name?: string;
  userId?: string;
  username?: string;
}

export interface EmailSendVerificationResponse {
  verify?: { success?: boolean };
}

export interface SetupCreateResponse {
  user?: AuthUser;
}

export interface SetupRetrieveResponse {
  is_setup?: boolean;
}

/* -------------------------------------------------------------------------------------------------
 * Promise compatibility
 * ----------------------------------------------------------------------------------------------- */

export type LegacyPromise<T> = Promise<T> & {
  asResponse(): Promise<Response>;
  withResponse(): Promise<{ data: T; response: Response }>;
};

/**
 * Adds the old `.withResponse()` / `.asResponse()` helpers to a new `ApiPromise`.
 *
 * The new engine only exposes the parsed value plus the status and headers, so the `Response` here
 * is rebuilt from those. It is good enough for `response.status` / `response.headers`; it is not
 * the original streaming response.
 */
function withLegacyApi<T, E extends ApiError>(promise: ApiPromise<T, E>): LegacyPromise<T> {
  const legacy = promise as unknown as LegacyPromise<T>;

  const toResponse = async (): Promise<Response> => {
    const result = await promise.asApiResult();
    if (!result.ok) {
      // Re-run the throwing path so the caller receives the real ApiError, not a rebuilt one.
      await promise;
      throw new Error("unreachable");
    }
    const body = result.value === undefined ? null : JSON.stringify(result.value);
    return new Response(body, { status: result.status, headers: result.headers });
  };

  legacy.asResponse = toResponse;
  legacy.withResponse = async () => ({ data: await promise, response: await toResponse() });
  return legacy;
}

type RawRequest = <T>(
  path: string,
  init: { method: string; body?: unknown },
  options?: RequestOptions,
) => LegacyPromise<T>;

/** Builds the fetch-backed request used by the few endpoints APIMatic did not generate. */
function createRawRequest(
  fetchImpl: typeof fetch,
  baseURL: string,
  apiKey: string | undefined,
): RawRequest {
  return <T>(path: string, init: { method: string; body?: unknown }, options?: RequestOptions) => {
    let pending: Promise<{ data: T; response: Response }> | undefined;
    const run = () => {
      pending ??= (async () => {
        const headers = new Headers();
        if (apiKey !== undefined) headers.set("Authorization", `Bearer ${apiKey}`);
        if (init.body !== undefined) headers.set("Content-Type", "application/json");

        const response = await fetchImpl(`${baseURL}${path}`, {
          method: init.method,
          headers,
          ...(init.body !== undefined ? { body: JSON.stringify(init.body) } : {}),
          ...(options?.signal !== undefined ? { signal: options.signal } : {}),
        });

        if (!response.ok) {
          throw new Error(`Logchimp request failed with ${response.status}: ${await response.text()}`);
        }
        if (response.status === 204) return { data: undefined as T, response };

        return { data: (await response.json()) as T, response };
      })();
      return pending;
    };

    const legacy = run().then((result) => result.data) as LegacyPromise<T>;
    legacy.asResponse = () => run().then((result) => result.response);
    legacy.withResponse = () => run();
    return legacy;
  };
}

/* -------------------------------------------------------------------------------------------------
 * Resource shims
 * ----------------------------------------------------------------------------------------------- */

class LegacyEmail {
  constructor(private readonly request: RawRequest) {}

  sendVerification(options?: RequestOptions) {
    return this.request<EmailSendVerificationResponse>("/auth/email/verify", { method: "POST" }, options);
  }
}

class LegacySetup {
  constructor(private readonly request: RawRequest) {}

  create(body: SetupCreateParams, options?: RequestOptions) {
    return this.request<SetupCreateResponse>("/auth/setup", { method: "POST", body }, options);
  }

  retrieve(options?: RequestOptions) {
    return this.request<SetupRetrieveResponse>("/auth/setup", { method: "GET" }, options);
  }
}

class LegacyAuth {
  readonly email: LegacyEmail;
  readonly setup: LegacySetup;

  constructor(
    private readonly client: LogchimpClient,
    request: RawRequest,
  ) {
    this.email = new LegacyEmail(request);
    this.setup = new LegacySetup(request);
  }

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

    return withLegacyApi(
      this.client.posts.filterPosts({ created: body.created, body: filterBody }, options),
    );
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
    const baseURL =
      options.baseURL ?? readEnv("LOGCHIMP_BASE_URL") ?? `${protocol}://${hostWithPort}/api/v1`;
    const fetchImpl = options.fetch ?? globalThis.fetch;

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

    const request = createRawRequest(fetchImpl, baseURL, apiKey);

    this.auth = new LegacyAuth(this.#client, request);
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
