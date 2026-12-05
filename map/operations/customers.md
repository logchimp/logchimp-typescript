<!-- Generated file — do not edit; regenerated with the SDK. -->

# Customers — operations

Accessor: `client.customers` · Source: `src/resources/customers.ts` · 1 operation · Request and error types: namespace `Customers`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `log-chimp`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### getCustomerById

- **Signature**: `getCustomerById(request: Customers.GetCustomerByIdRequest, options?: RequestOptions): ApiPromise<GetCustomerByIdResponseBody, Customers.GetCustomerByIdError>`
- **Wire**: `GET /customers/{customer_id}`
- **Auth**: `bearerAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `GetCustomerByIdResponseBody`
- **Error**: `LogChimpError` with `kind: "api"`, an instance of `Customers.GetCustomerByIdError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"invalidAuthHeaderErrorCode"` [400] `InvalidAuthHeaderErrorCode` · `"customersResponse"` [401] `CustomersResponse` · `"customersResponseGetCustomerById"` [403] `CustomersResponseGetCustomerById` · `"userNotFoundErrorCode"` [404] `UserNotFoundErrorCode` · `"internalServerErrorCode"` [500] `InternalServerErrorCode` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Customers.GetCustomerByIdRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `customerId` | `path` | `customer_id` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `GetCustomerByIdResponseBody` | `getCustomerByIdResponseBodySchema` | `src/models/get-customer-by-id-response-body.ts` |
| `InvalidAuthHeaderErrorCode` | `invalidAuthHeaderErrorCodeSchema` | `src/models/invalid-auth-header-error-code.ts` |
| `CustomersResponse` | `customersResponseSchema` | `src/models/unions/customers-response.ts` |
| `CustomersResponseGetCustomerById` | `customersResponseGetCustomerByIdSchema` | `src/models/unions/customers-response-get-customer-by-id.ts` |
| `UserNotFoundErrorCode` | `userNotFoundErrorCodeSchema` | `src/models/user-not-found-error-code.ts` |
| `InternalServerErrorCode` | `internalServerErrorCodeSchema` | `src/models/internal-server-error-code.ts` |

