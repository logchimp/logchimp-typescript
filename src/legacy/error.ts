/**
 * Legacy error classes matching the v0.0.2 Stainless-generated SDK.
 *
 * These classes are thrown by the legacy client to maintain backwards compatibility.
 * The new APIMatic-generated client throws ApiError subclasses instead; this module
 * translates them back to the old error hierarchy.
 */

/**
 * Cast an unknown value to an Error, extracting the message if possible.
 * Used for generating meaningful error messages from API responses.
 */
function castToError(err: unknown): Error {
  if (err instanceof Error) return err;
  if (typeof err === "string") return new Error(err);
  return new Error(String(err));
}

/**
 * Base class for all Logchimp errors.
 * This matches the v0.0.2 error hierarchy.
 */
export class LogchimpError extends Error {}

/**
 * API error thrown when the server responds with an error status.
 *
 * @template TStatus - HTTP status code (number or undefined)
 * @template THeaders - Response headers type
 * @template TError - Error body type
 */
export class APIError<
  TStatus extends number | undefined = number | undefined,
  THeaders extends Headers | undefined = Headers | undefined,
  TError extends object | undefined = object | undefined,
> extends LogchimpError {
  /** HTTP status for the response that caused the error. */
  readonly status: TStatus;
  /** HTTP headers for the response that caused the error. */
  readonly headers: THeaders;
  /** JSON body of the response that caused the error. */
  readonly error: TError;

  constructor(status: TStatus, error: TError, message: string | undefined, headers: THeaders) {
    super(`${APIError.makeMessage(status, error, message)}`);
    this.status = status;
    this.headers = headers;
    this.error = error;
  }

  private static makeMessage(
    status: number | undefined,
    error: unknown,
    message: string | undefined,
  ): string {
    const errorRecord = error as Record<string, unknown> | undefined;
    const msg =
      errorRecord?.message !== undefined
        ? typeof errorRecord.message === "string"
          ? errorRecord.message
          : JSON.stringify(errorRecord.message)
        : error
          ? JSON.stringify(error)
          : message;

    if (status && msg) {
      return `${status} ${msg}`;
    }
    if (status) {
      return `${status} status code (no body)`;
    }
    if (msg) {
      return String(msg);
    }
    return "(no status code or body)";
  }

  /**
   * Generate the appropriate error class based on the HTTP status code.
   */
  static generate(
    status: number | undefined,
    errorResponse: object | undefined,
    message: string | undefined,
    headers: Headers | undefined,
  ): APIError {
    if (!status || !headers) {
      return new APIConnectionError({ message, cause: castToError(errorResponse) });
    }

    const error = errorResponse as Record<string, unknown>;

    if (status === 400) {
      return new BadRequestError(status, error, message, headers);
    }

    if (status === 401) {
      return new AuthenticationError(status, error, message, headers);
    }

    if (status === 403) {
      return new PermissionDeniedError(status, error, message, headers);
    }

    if (status === 404) {
      return new NotFoundError(status, error, message, headers);
    }

    if (status === 409) {
      return new ConflictError(status, error, message, headers);
    }

    if (status === 422) {
      return new UnprocessableEntityError(status, error, message, headers);
    }

    if (status === 429) {
      return new RateLimitError(status, error, message, headers);
    }

    if (status >= 500) {
      return new InternalServerError(status, error, message, headers);
    }

    return new APIError(status, error, message, headers);
  }
}

/** Error thrown when a request is aborted by the user. */
export class APIUserAbortError extends APIError<undefined, undefined, undefined> {
  constructor({ message }: { message?: string } = {}) {
    super(undefined, undefined, message || "Request was aborted.", undefined);
  }
}

/** Error thrown when a connection fails before receiving a response. */
export class APIConnectionError extends APIError<undefined, undefined, undefined> {
  constructor({ message, cause }: { message?: string | undefined; cause?: Error | undefined }) {
    super(undefined, undefined, message || "Connection error.", undefined);
    // In some environments the 'cause' property is already declared
    // @ts-ignore
    if (cause) this.cause = cause;
  }
}

/** Error thrown when a request times out. */
export class APIConnectionTimeoutError extends APIConnectionError {
  constructor({ message }: { message?: string } = {}) {
    super({ message: message ?? "Request timed out." });
  }
}

/** Error thrown for HTTP 400 Bad Request responses. */
export class BadRequestError extends APIError<400, Headers> {}

/** Error thrown for HTTP 401 Unauthorized responses. */
export class AuthenticationError extends APIError<401, Headers> {}

/** Error thrown for HTTP 403 Forbidden responses. */
export class PermissionDeniedError extends APIError<403, Headers> {}

/** Error thrown for HTTP 404 Not Found responses. */
export class NotFoundError extends APIError<404, Headers> {}

/** Error thrown for HTTP 409 Conflict responses. */
export class ConflictError extends APIError<409, Headers> {}

/** Error thrown for HTTP 422 Unprocessable Entity responses. */
export class UnprocessableEntityError extends APIError<422, Headers> {}

/** Error thrown for HTTP 429 Rate Limit responses. */
export class RateLimitError extends APIError<429, Headers> {}

/** Error thrown for HTTP 5xx Internal Server Error responses. */
export class InternalServerError extends APIError<number, Headers> {}
