# Reference

> Source: [LogchimpClient](src/client.ts)

<details>
<summary><code>searchBoardByName(request: LogchimpClient.SearchBoardByNameRequest, options?: RequestOptions): ApiPromise&lt;SearchBoardResponseBody, LogchimpClient.SearchBoardByNameError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Search boards by board name

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.searchBoardByName({ name: "some example string" });
  // TODO: Handle 'response' of type SearchBoardResponseBody
} catch (err) {
  // TODO: Handle 'err' of type LogchimpClient.SearchBoardByNameError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.searchBoardByName({ name: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type SearchBoardResponseBody
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>name</code> | <code>string</code> | Name of the board |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.searchBoardByName(request)`

- **OnSuccess**: <code>[SearchBoardResponseBody](src/models/search-board-response-body.ts)</code>
- **OnError**: throws <code>[LogchimpClient.SearchBoardByNameError](src/client.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.searchBoardByName(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;SearchBoardResponseBody, LogchimpClient.SearchBoardByNameError&gt;</code>, with `result.value` of type <code>[SearchBoardResponseBody](src/models/search-board-response-body.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[LogchimpError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>serviceHealthCheck(options?: RequestOptions): ApiPromise&lt;undefined, ApiError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Service heath check.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.serviceHealthCheck();
} catch (err) {
  // TODO: Handle 'err' of type ApiError, where 'err.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.serviceHealthCheck().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', where 'result.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.serviceHealthCheck()`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[ApiError](src/core/api-error.ts)</code>, with `err.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm

**As ApiResult**: `await client.serviceHealthCheck().asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, ApiError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm, with `result.message`

**Thrown**: <code>[LogchimpError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Auth

> Source: [Auth](src/resources/auth.ts)

<details>
<summary><code>userSignin(request: Auth.UserSigninRequest, options?: RequestOptions): ApiPromise&lt;LoginResponseBody, Auth.UserSigninError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Login to account using email and password.
Customers on the Pro plan or a higher plan can use the [domain blacklist feature](https://docs.logchimp.app/guide/user). For plan details, see [LogChimp pricing](https://logchimp.app/pricing). If license validation fails, LogChimp disables the feature. 
**LogChimp Self-Managed**: Read the [documentation](https://docs.logchimp.app/self-hosting/environment-variables#mail) to configure domain blacklist.


</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.auth2.userSignin({
    body: { email: "user@example.com", password: "some example password" },
  });
  // TODO: Handle 'response' of type LoginResponseBody
} catch (err) {
  // TODO: Handle 'err' of type Auth.UserSigninError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.auth2
  .userSignin({ body: { email: "user@example.com", password: "some example password" } })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type LoginResponseBody
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body</code> | <code>[LoginRequestBody](src/models/login-request-body.ts)</code> | Login to account using email and password. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.auth2.userSignin(request)`

- **OnSuccess**: <code>[LoginResponseBody](src/models/login-response-body.ts)</code>
- **OnError**: throws <code>[Auth.UserSigninError](src/resources/auth.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.auth2.userSignin(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;LoginResponseBody, Auth.UserSigninError&gt;</code>, with `result.value` of type <code>[LoginResponseBody](src/models/login-response-body.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[LogchimpError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>userSignup(request: Auth.UserSignupRequest, options?: RequestOptions): ApiPromise&lt;SignupResponseBody, Auth.UserSignupError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Create a new user account.
Customers on the Pro plan or a higher plan can use the [domain blacklist feature](https://docs.logchimp.app/guide/user). For plan details, see [LogChimp pricing](https://logchimp.app/pricing). If license validation fails, LogChimp disables the feature. 
**LogChimp Self-Managed**: Read the [documentation](https://docs.logchimp.app/self-hosting/environment-variables#mail) to configure domain blacklist.


</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.auth2.userSignup({
    body: { email: "user@example.com", password: "some example password" },
  });
  // TODO: Handle 'response' of type SignupResponseBody
} catch (err) {
  // TODO: Handle 'err' of type Auth.UserSignupError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.auth2
  .userSignup({ body: { email: "user@example.com", password: "some example password" } })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type SignupResponseBody
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body</code> | <code>[LoginRequestBody](src/models/login-request-body.ts)</code> | Create account using email and password. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.auth2.userSignup(request)`

- **OnSuccess**: <code>[SignupResponseBody](src/models/signup-response-body.ts)</code>
- **OnError**: throws <code>[Auth.UserSignupError](src/resources/auth.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.auth2.userSignup(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;SignupResponseBody, Auth.UserSignupError&gt;</code>, with `result.value` of type <code>[SignupResponseBody](src/models/signup-response-body.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[LogchimpError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## MeApi

> Source: [MeApi](src/resources/me-api.ts)

<details>
<summary><code>getAuthUserInfo(options?: RequestOptions): ApiPromise&lt;AuthMeResponseBody, MeApi.GetAuthUserInfoError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Get authenticated user account information.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.meApi.getAuthUserInfo();
  // TODO: Handle 'response' of type AuthMeResponseBody
} catch (err) {
  // TODO: Handle 'err' of type MeApi.GetAuthUserInfoError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.meApi.getAuthUserInfo().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type AuthMeResponseBody
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.meApi.getAuthUserInfo()`

- **OnSuccess**: <code>[AuthMeResponseBody](src/models/auth-me-response-body.ts)</code>
- **OnError**: throws <code>[MeApi.GetAuthUserInfoError](src/resources/me-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.meApi.getAuthUserInfo().asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;AuthMeResponseBody, MeApi.GetAuthUserInfoError&gt;</code>, with `result.value` of type <code>[AuthMeResponseBody](src/models/auth-me-response-body.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[LogchimpError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getUserProfile(options?: RequestOptions): ApiPromise&lt;GetUserProfileResponseBody, MeApi.GetUserProfileError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Get authenticated user profile

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.meApi.getUserProfile();
  // TODO: Handle 'response' of type GetUserProfileResponseBody
} catch (err) {
  // TODO: Handle 'err' of type MeApi.GetUserProfileError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.meApi.getUserProfile().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GetUserProfileResponseBody
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.meApi.getUserProfile()`

- **OnSuccess**: <code>[GetUserProfileResponseBody](src/models/get-user-profile-response-body.ts)</code>
- **OnError**: throws <code>[MeApi.GetUserProfileError](src/resources/me-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.meApi.getUserProfile().asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GetUserProfileResponseBody, MeApi.GetUserProfileError&gt;</code>, with `result.value` of type <code>[GetUserProfileResponseBody](src/models/get-user-profile-response-body.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[LogchimpError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateUserProfile(request?: MeApi.UpdateUserProfileRequest, options?: RequestOptions): ApiPromise&lt;UpdateUserProfileResponseBody, MeApi.UpdateUserProfileError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Update authenticated user profile

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.meApi.updateUserProfile();
  // TODO: Handle 'response' of type UpdateUserProfileResponseBody
} catch (err) {
  // TODO: Handle 'err' of type MeApi.UpdateUserProfileError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.meApi.updateUserProfile().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type UpdateUserProfileResponseBody
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[UpdateUserProfileRequestBody](src/models/update-user-profile-request-body.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.meApi.updateUserProfile(request)`

- **OnSuccess**: <code>[UpdateUserProfileResponseBody](src/models/update-user-profile-response-body.ts)</code>
- **OnError**: throws <code>[MeApi.UpdateUserProfileError](src/resources/me-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.meApi.updateUserProfile(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;UpdateUserProfileResponseBody, MeApi.UpdateUserProfileError&gt;</code>, with `result.value` of type <code>[UpdateUserProfileResponseBody](src/models/update-user-profile-response-body.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[LogchimpError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Users

> Source: [Users](src/resources/users.ts)

<details>
<summary><code>filterUsers(request?: Users.FilterUsersRequest, options?: RequestOptions): ApiPromise&lt;GetUsersResponseBodyFilterUsers, Users.FilterUsersError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Get all the users

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.users.filterUsers();
  // TODO: Handle 'response' of type GetUsersResponseBodyFilterUsers
} catch (err) {
  // TODO: Handle 'err' of type Users.FilterUsersError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.users.filterUsers().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GetUsersResponseBodyFilterUsers
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>first?</code> | <code>string</code> | Number of items to return in a request |
| <code>after?</code> | <code>string</code> | Cursor for pagination |
| <code>page?</code> | <code>string</code> | -<br>**Default**: "1" |
| <code>limit?</code> | <code>string</code> | -<br>**Default**: "10" |
| <code>created?</code> | <code>[SortTypeEnumFilterUsers](src/models/sort-type-enum-filter-users.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.users.filterUsers(request)`

- **OnSuccess**: <code>[GetUsersResponseBodyFilterUsers](src/models/unions/get-users-response-body-filter-users.ts)</code>
- **OnError**: throws <code>[Users.FilterUsersError](src/resources/users.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.users.filterUsers(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GetUsersResponseBodyFilterUsers, Users.FilterUsersError&gt;</code>, with `result.value` of type <code>[GetUsersResponseBodyFilterUsers](src/models/unions/get-users-response-body-filter-users.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[LogchimpError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Customers

> Source: [Customers](src/resources/customers.ts)

<details>
<summary><code>getCustomerById(request: Customers.GetCustomerByIdRequest, options?: RequestOptions): ApiPromise&lt;GetCustomerByIdResponseBody, Customers.GetCustomerByIdError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Get customer info for the given `customer_id`.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.customers.getCustomerById({ customerId: "some example string" });
  // TODO: Handle 'response' of type GetCustomerByIdResponseBody
} catch (err) {
  // TODO: Handle 'err' of type Customers.GetCustomerByIdError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.customers.getCustomerById({ customerId: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GetCustomerByIdResponseBody
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>customerId</code> | <code>string</code> | ID of the customer |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.customers.getCustomerById(request)`

- **OnSuccess**: <code>[GetCustomerByIdResponseBody](src/models/get-customer-by-id-response-body.ts)</code>
- **OnError**: throws <code>[Customers.GetCustomerByIdError](src/resources/customers.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.customers.getCustomerById(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GetCustomerByIdResponseBody, Customers.GetCustomerByIdError&gt;</code>, with `result.value` of type <code>[GetCustomerByIdResponseBody](src/models/get-customer-by-id-response-body.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[LogchimpError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Posts

> Source: [Posts](src/resources/posts.ts)

<details>
<summary><code>addVoteOnBehalfOfUser(request: Posts.AddVoteOnBehalfOfUserRequest, options?: RequestOptions): ApiPromise&lt;AddVoteOnBehalfOfUserResponseBody, Posts.AddVoteOnBehalfOfUserError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Add vote on behalf of user to a post

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.posts.addVoteOnBehalfOfUser({
    postId: "some example string",
    userId: "some example string",
  });
  // TODO: Handle 'response' of type AddVoteOnBehalfOfUserResponseBody
} catch (err) {
  // TODO: Handle 'err' of type Posts.AddVoteOnBehalfOfUserError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.posts
  .addVoteOnBehalfOfUser({ postId: "some example string", userId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type AddVoteOnBehalfOfUserResponseBody
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>postId</code> | <code>string</code> | ID of the post |
| <code>userId</code> | <code>string</code> | ID of the user |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.posts.addVoteOnBehalfOfUser(request)`

- **OnSuccess**: <code>[AddVoteOnBehalfOfUserResponseBody](src/models/add-vote-on-behalf-of-user-response-body.ts)</code>
- **OnError**: throws <code>[Posts.AddVoteOnBehalfOfUserError](src/resources/posts.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.posts.addVoteOnBehalfOfUser(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;AddVoteOnBehalfOfUserResponseBody, Posts.AddVoteOnBehalfOfUserError&gt;</code>, with `result.value` of type <code>[AddVoteOnBehalfOfUserResponseBody](src/models/add-vote-on-behalf-of-user-response-body.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[LogchimpError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>createPost(request?: Posts.CreatePostRequest, options?: RequestOptions): ApiPromise&lt;CreatePostResponseBody, Posts.CreatePostError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Create a new post

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.posts.createPost();
  // TODO: Handle 'response' of type CreatePostResponseBody
} catch (err) {
  // TODO: Handle 'err' of type Posts.CreatePostError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.posts.createPost().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type CreatePostResponseBody
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[CreatePostRequestBody](src/models/create-post-request-body.ts)</code> | Create post request body |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.posts.createPost(request)`

- **OnSuccess**: <code>[CreatePostResponseBody](src/models/create-post-response-body.ts)</code>
- **OnError**: throws <code>[Posts.CreatePostError](src/resources/posts.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.posts.createPost(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;CreatePostResponseBody, Posts.CreatePostError&gt;</code>, with `result.value` of type <code>[CreatePostResponseBody](src/models/create-post-response-body.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[LogchimpError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deletePost(request?: Posts.DeletePostRequest, options?: RequestOptions): ApiPromise&lt;undefined, Posts.DeletePostError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Delete a posts

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.posts.deletePost();
} catch (err) {
  // TODO: Handle 'err' of type Posts.DeletePostError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.posts.deletePost().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[DeletePostByIdRequestBody](src/models/delete-post-by-id-request-body.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.posts.deletePost(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Posts.DeletePostError](src/resources/posts.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.posts.deletePost(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Posts.DeletePostError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[LogchimpError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>filterPosts(request?: Posts.FilterPostsRequest, options?: RequestOptions): ApiPromise&lt;GetFilterPostResponseBodyFilterPosts, Posts.FilterPostsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Get all the posts

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.posts.filterPosts();
  // TODO: Handle 'response' of type GetFilterPostResponseBodyFilterPosts
} catch (err) {
  // TODO: Handle 'err' of type Posts.FilterPostsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.posts.filterPosts().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GetFilterPostResponseBodyFilterPosts
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>first?</code> | <code>string</code> | Number of items to return in a request |
| <code>after?</code> | <code>string</code> | Cursor for pagination |
| <code>created?</code> | <code>[SortTypeEnum](src/models/sort-type-enum.ts)</code> | Sort posts by creation date in 'asc' or 'desc' order. |
| <code>body?</code> | <code>[GetFilterPostRequestBody](src/models/get-filter-post-request-body.ts)</code> | Filter post request body |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.posts.filterPosts(request)`

- **OnSuccess**: <code>[GetFilterPostResponseBodyFilterPosts](src/models/unions/get-filter-post-response-body-filter-posts.ts)</code>
- **OnError**: throws <code>[Posts.FilterPostsError](src/resources/posts.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.posts.filterPosts(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GetFilterPostResponseBodyFilterPosts, Posts.FilterPostsError&gt;</code>, with `result.value` of type <code>[GetFilterPostResponseBodyFilterPosts](src/models/unions/get-filter-post-response-body-filter-posts.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[LogchimpError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getPostVotes(request: Posts.GetPostVotesRequest, options?: RequestOptions): ApiPromise&lt;GetPostVotesResponseBody, Posts.GetPostVotesError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Get all the votes for a post

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.posts.getPostVotes({ postId: "some example string" });
  // TODO: Handle 'response' of type GetPostVotesResponseBody
} catch (err) {
  // TODO: Handle 'err' of type Posts.GetPostVotesError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.posts.getPostVotes({ postId: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GetPostVotesResponseBody
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>postId</code> | <code>string</code> | ID of the post to get votes for. |
| <code>first?</code> | <code>string</code> | Number of items to return in a request |
| <code>after?</code> | <code>string</code> | Cursor for pagination |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.posts.getPostVotes(request)`

- **OnSuccess**: <code>[GetPostVotesResponseBody](src/models/get-post-votes-response-body.ts)</code>
- **OnError**: throws <code>[Posts.GetPostVotesError](src/resources/posts.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.posts.getPostVotes(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GetPostVotesResponseBody, Posts.GetPostVotesError&gt;</code>, with `result.value` of type <code>[GetPostVotesResponseBody](src/models/get-post-votes-response-body.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[LogchimpError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>postBySlug(request?: Posts.PostBySlugRequest, options?: RequestOptions): ApiPromise&lt;GetPostBySlugResponseBody, Posts.PostBySlugError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Get post by Slug

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.posts.postBySlug();
  // TODO: Handle 'response' of type GetPostBySlugResponseBody
} catch (err) {
  // TODO: Handle 'err' of type Posts.PostBySlugError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.posts.postBySlug().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GetPostBySlugResponseBody
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[GetPostBySlugRequestBody](src/models/get-post-by-slug-request-body.ts)</code> | Post by Slug request body |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.posts.postBySlug(request)`

- **OnSuccess**: <code>[GetPostBySlugResponseBody](src/models/get-post-by-slug-response-body.ts)</code>
- **OnError**: throws <code>[Posts.PostBySlugError](src/resources/posts.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.posts.postBySlug(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GetPostBySlugResponseBody, Posts.PostBySlugError&gt;</code>, with `result.value` of type <code>[GetPostBySlugResponseBody](src/models/get-post-by-slug-response-body.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[LogchimpError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>removeVoteOnBehalfOfUser(request: Posts.RemoveVoteOnBehalfOfUserRequest, options?: RequestOptions): ApiPromise&lt;undefined, Posts.RemoveVoteOnBehalfOfUserError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Remove vote on behalf of user from a post

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.posts.removeVoteOnBehalfOfUser({
    postId: "some example string",
    userId: "some example string",
  });
} catch (err) {
  // TODO: Handle 'err' of type Posts.RemoveVoteOnBehalfOfUserError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.posts
  .removeVoteOnBehalfOfUser({ postId: "some example string", userId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>postId</code> | <code>string</code> | ID of the post |
| <code>userId</code> | <code>string</code> | ID of the user |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.posts.removeVoteOnBehalfOfUser(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Posts.RemoveVoteOnBehalfOfUserError](src/resources/posts.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.posts.removeVoteOnBehalfOfUser(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Posts.RemoveVoteOnBehalfOfUserError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[LogchimpError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updatePost(request?: Posts.UpdatePostRequest, options?: RequestOptions): ApiPromise&lt;UpdatePostResponseBody, Posts.UpdatePostError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Update a post

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.posts.updatePost();
  // TODO: Handle 'response' of type UpdatePostResponseBody
} catch (err) {
  // TODO: Handle 'err' of type Posts.UpdatePostError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.posts.updatePost().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type UpdatePostResponseBody
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[UpdatePostEeRequestBody](src/models/update-post-ee-request-body.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.posts.updatePost(request)`

- **OnSuccess**: <code>[UpdatePostResponseBody](src/models/update-post-response-body.ts)</code>
- **OnError**: throws <code>[Posts.UpdatePostError](src/resources/posts.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.posts.updatePost(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;UpdatePostResponseBody, Posts.UpdatePostError&gt;</code>, with `result.value` of type <code>[UpdatePostResponseBody](src/models/update-post-response-body.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[LogchimpError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Activity

> Source: [Activity](src/resources/activity.ts)

<details>
<summary><code>deleteComment(request: Activity.DeleteCommentRequest, options?: RequestOptions): ApiPromise&lt;undefined, Activity.DeleteCommentError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Delete comment

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.activity.deleteComment({ postId: "some example string", commentId: "some example string" });
} catch (err) {
  // TODO: Handle 'err' of type Activity.DeleteCommentError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.activity
  .deleteComment({ postId: "some example string", commentId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>postId</code> | <code>string</code> | ID of the post |
| <code>commentId</code> | <code>string</code> | ID of the comment |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.activity.deleteComment(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Activity.DeleteCommentError](src/resources/activity.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.activity.deleteComment(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Activity.DeleteCommentError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[LogchimpError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getPostActivity(request: Activity.GetPostActivityRequest, options?: RequestOptions): ApiPromise&lt;GetPostActivityResponseBody, Activity.GetPostActivityError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Get post activity

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.activity.getPostActivity({
    postId: "some example string",
    page: "1",
    limit: "10",
  });
  // TODO: Handle 'response' of type GetPostActivityResponseBody
} catch (err) {
  // TODO: Handle 'err' of type Activity.GetPostActivityError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.activity
  .getPostActivity({ postId: "some example string", page: "1", limit: "10" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GetPostActivityResponseBody
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>postId</code> | <code>string</code> | ID of the post |
| <code>visibility?</code> | <code>[PostActivityVisibilityEnum](src/models/post-activity-visibility-enum.ts)</code> | - |
| <code>page?</code> | <code>string</code> | Page number of the results to fetch. Default to page 1. |
| <code>limit?</code> | <code>string</code> | "Number of posts to return in a single request. Default to 10 activities per page." |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.activity.getPostActivity(request)`

- **OnSuccess**: <code>[GetPostActivityResponseBody](src/models/get-post-activity-response-body.ts)</code>
- **OnError**: throws <code>[Activity.GetPostActivityError](src/resources/activity.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.activity.getPostActivity(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GetPostActivityResponseBody, Activity.GetPostActivityError&gt;</code>, with `result.value` of type <code>[GetPostActivityResponseBody](src/models/get-post-activity-response-body.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[LogchimpError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>postComment(request: Activity.PostCommentRequest, options?: RequestOptions): ApiPromise&lt;CreatePostCommentResponseBody, Activity.PostCommentError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Submit a comment to a post for the given `post_id`.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.activity.postComment({ postId: "some example string" });
  // TODO: Handle 'response' of type CreatePostCommentResponseBody
} catch (err) {
  // TODO: Handle 'err' of type Activity.PostCommentError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.activity.postComment({ postId: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type CreatePostCommentResponseBody
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>postId</code> | <code>string</code> | ID of the post |
| <code>body?</code> | <code>[CreatePostCommentRequestBody](src/models/create-post-comment-request-body.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.activity.postComment(request)`

- **OnSuccess**: <code>[CreatePostCommentResponseBody](src/models/create-post-comment-response-body.ts)</code>
- **OnError**: throws <code>[Activity.PostCommentError](src/resources/activity.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.activity.postComment(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;CreatePostCommentResponseBody, Activity.PostCommentError&gt;</code>, with `result.value` of type <code>[CreatePostCommentResponseBody](src/models/create-post-comment-response-body.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[LogchimpError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateComment(request: Activity.UpdateCommentRequest, options?: RequestOptions): ApiPromise&lt;UpdatePostCommentResponseBody, Activity.UpdateCommentError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Update comment

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.activity.updateComment({
    postId: "some example string",
    commentId: "some example string",
    body: { body: "some example string", isInternal: true, isSpam: true },
  });
  // TODO: Handle 'response' of type UpdatePostCommentResponseBody
} catch (err) {
  // TODO: Handle 'err' of type Activity.UpdateCommentError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.activity
  .updateComment({
    postId: "some example string",
    commentId: "some example string",
    body: { body: "some example string", isInternal: true, isSpam: true },
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type UpdatePostCommentResponseBody
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>postId</code> | <code>string</code> | ID of the post |
| <code>commentId</code> | <code>string</code> | ID of the comment |
| <code>body</code> | <code>[UpdatePostCommentRequestBody](src/models/update-post-comment-request-body.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.activity.updateComment(request)`

- **OnSuccess**: <code>[UpdatePostCommentResponseBody](src/models/update-post-comment-response-body.ts)</code>
- **OnError**: throws <code>[Activity.UpdateCommentError](src/resources/activity.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.activity.updateComment(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;UpdatePostCommentResponseBody, Activity.UpdateCommentError&gt;</code>, with `result.value` of type <code>[UpdatePostCommentResponseBody](src/models/update-post-comment-response-body.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[LogchimpError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Boards

> Source: [Boards](src/resources/boards.ts)

<details>
<summary><code>checkBoardName(request?: Boards.CheckBoardNameRequest, options?: RequestOptions): ApiPromise&lt;CheckBoardSlugResponseBody, Boards.CheckBoardNameError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

This endpoint is deprecated and will be removed in next major release.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.boards.checkBoardName();
  // TODO: Handle 'response' of type CheckBoardSlugResponseBody
} catch (err) {
  // TODO: Handle 'err' of type Boards.CheckBoardNameError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.boards.checkBoardName().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type CheckBoardSlugResponseBody
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[CheckBoardNameRequestBody](src/models/check-board-name-request-body.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.boards.checkBoardName(request)`

- **OnSuccess**: <code>[CheckBoardSlugResponseBody](src/models/check-board-slug-response-body.ts)</code>
- **OnError**: throws <code>[Boards.CheckBoardNameError](src/resources/boards.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.boards.checkBoardName(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;CheckBoardSlugResponseBody, Boards.CheckBoardNameError&gt;</code>, with `result.value` of type <code>[CheckBoardSlugResponseBody](src/models/check-board-slug-response-body.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[LogchimpError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>checkBoardSlug(request?: Boards.CheckBoardSlugRequest, options?: RequestOptions): ApiPromise&lt;CheckBoardSlugResponseBody, Boards.CheckBoardSlugError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Check availability of the board slug

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.boards.checkBoardSlug();
  // TODO: Handle 'response' of type CheckBoardSlugResponseBody
} catch (err) {
  // TODO: Handle 'err' of type Boards.CheckBoardSlugError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.boards.checkBoardSlug().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type CheckBoardSlugResponseBody
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[CheckBoardSlugRequestBody](src/models/check-board-slug-request-body.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.boards.checkBoardSlug(request)`

- **OnSuccess**: <code>[CheckBoardSlugResponseBody](src/models/check-board-slug-response-body.ts)</code>
- **OnError**: throws <code>[Boards.CheckBoardSlugError](src/resources/boards.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.boards.checkBoardSlug(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;CheckBoardSlugResponseBody, Boards.CheckBoardSlugError&gt;</code>, with `result.value` of type <code>[CheckBoardSlugResponseBody](src/models/check-board-slug-response-body.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[LogchimpError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>createBoard(request?: Boards.CreateBoardRequest, options?: RequestOptions): ApiPromise&lt;CreateBoardResponseBody, Boards.CreateBoardError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Create new board

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.boards.createBoard();
  // TODO: Handle 'response' of type CreateBoardResponseBody
} catch (err) {
  // TODO: Handle 'err' of type Boards.CreateBoardError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.boards.createBoard().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type CreateBoardResponseBody
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[CreateBoardRequestBody](src/models/create-board-request-body.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.boards.createBoard(request)`

- **OnSuccess**: <code>[CreateBoardResponseBody](src/models/create-board-response-body.ts)</code>
- **OnError**: throws <code>[Boards.CreateBoardError](src/resources/boards.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.boards.createBoard(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;CreateBoardResponseBody, Boards.CreateBoardError&gt;</code>, with `result.value` of type <code>[CreateBoardResponseBody](src/models/create-board-response-body.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[LogchimpError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteBoard(request?: Boards.DeleteBoardRequest, options?: RequestOptions): ApiPromise&lt;undefined, Boards.DeleteBoardError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Delete board

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.boards.deleteBoard();
} catch (err) {
  // TODO: Handle 'err' of type Boards.DeleteBoardError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.boards.deleteBoard().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[DeleteBoardRequestBody](src/models/delete-board-request-body.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.boards.deleteBoard(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Boards.DeleteBoardError](src/resources/boards.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.boards.deleteBoard(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Boards.DeleteBoardError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[LogchimpError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>filterPublicBoards(request?: Boards.FilterPublicBoardsRequest, options?: RequestOptions): ApiPromise&lt;FilterBoardResponseBodyFilterPublicBoards, Boards.FilterPublicBoardsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Get all the public boards.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.boards.filterPublicBoards();
  // TODO: Handle 'response' of type FilterBoardResponseBodyFilterPublicBoards
} catch (err) {
  // TODO: Handle 'err' of type Boards.FilterPublicBoardsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.boards.filterPublicBoards().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type FilterBoardResponseBodyFilterPublicBoards
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>first?</code> | <code>string</code> | Number of items to return in a request |
| <code>after?</code> | <code>string</code> | Cursor for pagination |
| <code>created?</code> | <code>[SortTypeEnumVariantGbnowg](src/models/sort-type-enum-variant-gbnowg.ts)</code> | - |
| <code>limit?</code> | <code>string</code> | -<br>**Default**: "10" |
| <code>page?</code> | <code>string</code> | -<br>**Default**: "1" |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.boards.filterPublicBoards(request)`

- **OnSuccess**: <code>[FilterBoardResponseBodyFilterPublicBoards](src/models/unions/filter-board-response-body-filter-public-boards.ts)</code>
- **OnError**: throws <code>[Boards.FilterPublicBoardsError](src/resources/boards.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.boards.filterPublicBoards(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;FilterBoardResponseBodyFilterPublicBoards, Boards.FilterPublicBoardsError&gt;</code>, with `result.value` of type <code>[FilterBoardResponseBodyFilterPublicBoards](src/models/unions/filter-board-response-body-filter-public-boards.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[LogchimpError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getBoardByUrl(request: Boards.GetBoardByUrlRequest, options?: RequestOptions): ApiPromise&lt;GetBoardByUrlResponseBody, Boards.GetBoardByUrlError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Get board by Url

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.boards.getBoardByUrl({ url: "some example string" });
  // TODO: Handle 'response' of type GetBoardByUrlResponseBody
} catch (err) {
  // TODO: Handle 'err' of type Boards.GetBoardByUrlError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.boards.getBoardByUrl({ url: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GetBoardByUrlResponseBody
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>url</code> | <code>string</code> | Url of the board |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.boards.getBoardByUrl(request)`

- **OnSuccess**: <code>[GetBoardByUrlResponseBody](src/models/get-board-by-url-response-body.ts)</code>
- **OnError**: throws <code>[Boards.GetBoardByUrlError](src/resources/boards.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.boards.getBoardByUrl(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GetBoardByUrlResponseBody, Boards.GetBoardByUrlError&gt;</code>, with `result.value` of type <code>[GetBoardByUrlResponseBody](src/models/get-board-by-url-response-body.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[LogchimpError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listBoards(request?: Boards.ListBoardsRequest, options?: RequestOptions): ApiPromise&lt;GetBoardsResponseBody, Boards.ListBoardsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Get all public/private boards.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.boards.listBoards();
  // TODO: Handle 'response' of type GetBoardsResponseBody
} catch (err) {
  // TODO: Handle 'err' of type Boards.ListBoardsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.boards.listBoards().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GetBoardsResponseBody
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>created?</code> | <code>[SortTypeEnumVariantGbnowg](src/models/sort-type-enum-variant-gbnowg.ts)</code> | - |
| <code>limit?</code> | <code>string</code> | -<br>**Default**: "10" |
| <code>page?</code> | <code>string</code> | -<br>**Default**: "1" |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.boards.listBoards(request)`

- **OnSuccess**: <code>[GetBoardsResponseBody](src/models/get-boards-response-body.ts)</code>
- **OnError**: throws <code>[Boards.ListBoardsError](src/resources/boards.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.boards.listBoards(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GetBoardsResponseBody, Boards.ListBoardsError&gt;</code>, with `result.value` of type <code>[GetBoardsResponseBody](src/models/get-boards-response-body.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[LogchimpError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateBoard(request?: Boards.UpdateBoardRequest, options?: RequestOptions): ApiPromise&lt;UpdateBoardResponseBody, Boards.UpdateBoardError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Update board

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.boards.updateBoard();
  // TODO: Handle 'response' of type UpdateBoardResponseBody
} catch (err) {
  // TODO: Handle 'err' of type Boards.UpdateBoardError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.boards.updateBoard().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type UpdateBoardResponseBody
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[UpdateBoardRequestBody](src/models/update-board-request-body.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.boards.updateBoard(request)`

- **OnSuccess**: <code>[UpdateBoardResponseBody](src/models/update-board-response-body.ts)</code>
- **OnError**: throws <code>[Boards.UpdateBoardError](src/resources/boards.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.boards.updateBoard(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;UpdateBoardResponseBody, Boards.UpdateBoardError&gt;</code>, with `result.value` of type <code>[UpdateBoardResponseBody](src/models/update-board-response-body.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[LogchimpError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Roadmaps

> Source: [Roadmaps](src/resources/roadmaps.ts)

<details>
<summary><code>createRoadmap(request?: Roadmaps.CreateRoadmapRequest, options?: RequestOptions): ApiPromise&lt;CreateRoadmapResponseBody, Roadmaps.CreateRoadmapError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Create roadmap

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.roadmaps.createRoadmap();
  // TODO: Handle 'response' of type CreateRoadmapResponseBody
} catch (err) {
  // TODO: Handle 'err' of type Roadmaps.CreateRoadmapError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.roadmaps.createRoadmap().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type CreateRoadmapResponseBody
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[CreateRoadmapRequestBody](src/models/create-roadmap-request-body.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.roadmaps.createRoadmap(request)`

- **OnSuccess**: <code>[CreateRoadmapResponseBody](src/models/create-roadmap-response-body.ts)</code>
- **OnError**: throws <code>[Roadmaps.CreateRoadmapError](src/resources/roadmaps.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.roadmaps.createRoadmap(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;CreateRoadmapResponseBody, Roadmaps.CreateRoadmapError&gt;</code>, with `result.value` of type <code>[CreateRoadmapResponseBody](src/models/create-roadmap-response-body.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[LogchimpError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteRoadmap(request?: Roadmaps.DeleteRoadmapRequest, options?: RequestOptions): ApiPromise&lt;undefined, Roadmaps.DeleteRoadmapError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Delete roadmap

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.roadmaps.deleteRoadmap();
} catch (err) {
  // TODO: Handle 'err' of type Roadmaps.DeleteRoadmapError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.roadmaps.deleteRoadmap().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[DeleteRoadmapRequestBody](src/models/delete-roadmap-request-body.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.roadmaps.deleteRoadmap(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Roadmaps.DeleteRoadmapError](src/resources/roadmaps.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.roadmaps.deleteRoadmap(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Roadmaps.DeleteRoadmapError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[LogchimpError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>filterRoadmaps(request?: Roadmaps.FilterRoadmapsRequest, options?: RequestOptions): ApiPromise&lt;GetFilterRoadmapsResponseBody, Roadmaps.FilterRoadmapsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Get filter roadmaps

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.roadmaps.filterRoadmaps();
  // TODO: Handle 'response' of type GetFilterRoadmapsResponseBody
} catch (err) {
  // TODO: Handle 'err' of type Roadmaps.FilterRoadmapsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.roadmaps.filterRoadmaps().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GetFilterRoadmapsResponseBody
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>first?</code> | <code>string</code> | Number of items to return in a request |
| <code>after?</code> | <code>string</code> | Cursor for pagination |
| <code>visibility?</code> | <code>[FilterVisibilityEnum](src/models/filter-visibility-enum.ts)[]</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.roadmaps.filterRoadmaps(request)`

- **OnSuccess**: <code>[GetFilterRoadmapsResponseBody](src/models/get-filter-roadmaps-response-body.ts)</code>
- **OnError**: throws <code>[Roadmaps.FilterRoadmapsError](src/resources/roadmaps.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.roadmaps.filterRoadmaps(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GetFilterRoadmapsResponseBody, Roadmaps.FilterRoadmapsError&gt;</code>, with `result.value` of type <code>[GetFilterRoadmapsResponseBody](src/models/get-filter-roadmaps-response-body.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[LogchimpError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getRoadmapByUrl(request: Roadmaps.GetRoadmapByUrlRequest, options?: RequestOptions): ApiPromise&lt;GetRoadmapByUrlResponseBody, Roadmaps.GetRoadmapByUrlError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Get roadmap by Url

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.roadmaps.getRoadmapByUrl({ url: "some example string" });
  // TODO: Handle 'response' of type GetRoadmapByUrlResponseBody
} catch (err) {
  // TODO: Handle 'err' of type Roadmaps.GetRoadmapByUrlError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.roadmaps.getRoadmapByUrl({ url: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GetRoadmapByUrlResponseBody
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>url</code> | <code>string</code> | Url of the roadmap |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.roadmaps.getRoadmapByUrl(request)`

- **OnSuccess**: <code>[GetRoadmapByUrlResponseBody](src/models/get-roadmap-by-url-response-body.ts)</code>
- **OnError**: throws <code>[Roadmaps.GetRoadmapByUrlError](src/resources/roadmaps.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.roadmaps.getRoadmapByUrl(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GetRoadmapByUrlResponseBody, Roadmaps.GetRoadmapByUrlError&gt;</code>, with `result.value` of type <code>[GetRoadmapByUrlResponseBody](src/models/get-roadmap-by-url-response-body.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[LogchimpError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>searchRoadmaps(request: Roadmaps.SearchRoadmapsRequest, options?: RequestOptions): ApiPromise&lt;SearchRoadmapResponseBody, Roadmaps.SearchRoadmapsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Search roadmaps by name

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.roadmaps.searchRoadmaps({ name: "some example string" });
  // TODO: Handle 'response' of type SearchRoadmapResponseBody
} catch (err) {
  // TODO: Handle 'err' of type Roadmaps.SearchRoadmapsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.roadmaps.searchRoadmaps({ name: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type SearchRoadmapResponseBody
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>name</code> | <code>string</code> | Name of the roadmap |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.roadmaps.searchRoadmaps(request)`

- **OnSuccess**: <code>[SearchRoadmapResponseBody](src/models/search-roadmap-response-body.ts)</code>
- **OnError**: throws <code>[Roadmaps.SearchRoadmapsError](src/resources/roadmaps.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.roadmaps.searchRoadmaps(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;SearchRoadmapResponseBody, Roadmaps.SearchRoadmapsError&gt;</code>, with `result.value` of type <code>[SearchRoadmapResponseBody](src/models/search-roadmap-response-body.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[LogchimpError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateRoadmap(request?: Roadmaps.UpdateRoadmapRequest, options?: RequestOptions): ApiPromise&lt;UpdateRoadmapResponseBody, Roadmaps.UpdateRoadmapError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Update roadmap

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.roadmaps.updateRoadmap();
  // TODO: Handle 'response' of type UpdateRoadmapResponseBody
} catch (err) {
  // TODO: Handle 'err' of type Roadmaps.UpdateRoadmapError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.roadmaps.updateRoadmap().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type UpdateRoadmapResponseBody
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[UpdateRoadmapRequestBody](src/models/update-roadmap-request-body.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.roadmaps.updateRoadmap(request)`

- **OnSuccess**: <code>[UpdateRoadmapResponseBody](src/models/update-roadmap-response-body.ts)</code>
- **OnError**: throws <code>[Roadmaps.UpdateRoadmapError](src/resources/roadmaps.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.roadmaps.updateRoadmap(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;UpdateRoadmapResponseBody, Roadmaps.UpdateRoadmapError&gt;</code>, with `result.value` of type <code>[UpdateRoadmapResponseBody](src/models/update-roadmap-response-body.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[LogchimpError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## VotesApi

> Source: [VotesApi](src/resources/votes-api.ts)

<details>
<summary><code>addVoteToPost(request?: VotesApi.AddVoteToPostRequest, options?: RequestOptions): ApiPromise&lt;AddVoteToPostResponseBody, VotesApi.AddVoteToPostError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Vote on a post

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.votesApi.addVoteToPost();
  // TODO: Handle 'response' of type AddVoteToPostResponseBody
} catch (err) {
  // TODO: Handle 'err' of type VotesApi.AddVoteToPostError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.votesApi.addVoteToPost().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type AddVoteToPostResponseBody
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[AddVoteToPostRequestBody](src/models/add-vote-to-post-request-body.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.votesApi.addVoteToPost(request)`

- **OnSuccess**: <code>[AddVoteToPostResponseBody](src/models/add-vote-to-post-response-body.ts)</code>
- **OnError**: throws <code>[VotesApi.AddVoteToPostError](src/resources/votes-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.votesApi.addVoteToPost(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;AddVoteToPostResponseBody, VotesApi.AddVoteToPostError&gt;</code>, with `result.value` of type <code>[AddVoteToPostResponseBody](src/models/add-vote-to-post-response-body.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[LogchimpError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>removeVoteFromPost(request?: VotesApi.RemoveVoteFromPostRequest, options?: RequestOptions): ApiPromise&lt;RemoveVoteResponseBody, VotesApi.RemoveVoteFromPostError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Remove vote from a post

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.votesApi.removeVoteFromPost();
  // TODO: Handle 'response' of type RemoveVoteResponseBody
} catch (err) {
  // TODO: Handle 'err' of type VotesApi.RemoveVoteFromPostError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.votesApi.removeVoteFromPost().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type RemoveVoteResponseBody
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[RemoveVoteRequestBody](src/models/remove-vote-request-body.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.votesApi.removeVoteFromPost(request)`

- **OnSuccess**: <code>[RemoveVoteResponseBody](src/models/remove-vote-response-body.ts)</code>
- **OnError**: throws <code>[VotesApi.RemoveVoteFromPostError](src/resources/votes-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.votesApi.removeVoteFromPost(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;RemoveVoteResponseBody, VotesApi.RemoveVoteFromPostError&gt;</code>, with `result.value` of type <code>[RemoveVoteResponseBody](src/models/remove-vote-response-body.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[LogchimpError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

