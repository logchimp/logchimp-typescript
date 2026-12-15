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
