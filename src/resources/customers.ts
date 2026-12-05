import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import * as s from "../core/validation/index.js";
import {
  getCustomerByIdResponseBodySchema,
  type GetCustomerByIdResponseBody,
} from "../models/get-customer-by-id-response-body.js";
import {
  internalServerErrorCodeSchema,
  type InternalServerErrorCode,
} from "../models/internal-server-error-code.js";
import {
  invalidAuthHeaderErrorCodeSchema,
  type InvalidAuthHeaderErrorCode,
} from "../models/invalid-auth-header-error-code.js";
import {
  customersResponseGetCustomerByIdSchema,
  type CustomersResponseGetCustomerById,
} from "../models/unions/customers-response-get-customer-by-id.js";
import { customersResponseSchema, type CustomersResponse } from "../models/unions/customers-response.js";
import {
  userNotFoundErrorCodeSchema,
  type UserNotFoundErrorCode,
} from "../models/user-not-found-error-code.js";
import type { Servers } from "../servers.js";

/**
 * Customers submit feedback and add upvotes.
 */
export class Customers {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Get customer info
   *
   * @remarks
   * Get customer info for the given `customer_id`.
   *
   * @returns OK
   *
   * @throws {@link Customers.GetCustomerByIdError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link LogChimpError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getCustomerById(
    request: Customers.GetCustomerByIdRequest,
    options?: RequestOptions,
  ): ApiPromise<GetCustomerByIdResponseBody, Customers.GetCustomerByIdError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/customers/{customer_id}"),
        auth: this.#auth.bearerAuth,
        pathParams: [{ name: "customer_id", value: request.customerId, schema: s.string() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: getCustomerByIdResponseBodySchema },
        errorFactory: Customers.GetCustomerByIdError,
      },
      options,
    );
  }
}

export namespace Customers {
  export type GetCustomerByIdRequest = {
    /** ID of the customer */
    customerId: string;
  };

  export class GetCustomerByIdError extends ApiError {
    declare readonly payload:
      | Declared<"invalidAuthHeaderErrorCode", InvalidAuthHeaderErrorCode>
      | Declared<"customersResponse", CustomersResponse>
      | Declared<"customersResponseGetCustomerById", CustomersResponseGetCustomerById>
      | Declared<"userNotFoundErrorCode", UserNotFoundErrorCode>
      | Declared<"internalServerErrorCode", InternalServerErrorCode>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetCustomerByIdError> = [
      {
        on: 400,
        kind: "invalidAuthHeaderErrorCode",
        decode: { kind: "json", schema: invalidAuthHeaderErrorCodeSchema },
      },
      { on: 401, kind: "customersResponse", decode: { kind: "json", schema: customersResponseSchema } },
      {
        on: 403,
        kind: "customersResponseGetCustomerById",
        decode: { kind: "json", schema: customersResponseGetCustomerByIdSchema },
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
}
