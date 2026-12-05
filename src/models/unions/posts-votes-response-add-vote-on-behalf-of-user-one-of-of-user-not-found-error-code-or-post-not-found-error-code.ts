import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";
import { postNotFoundErrorCodeSchema, type PostNotFoundErrorCode } from "../post-not-found-error-code.js";
import { userNotFoundErrorCodeSchema, type UserNotFoundErrorCode } from "../user-not-found-error-code.js";

export type PostsVotesResponseAddVoteOnBehalfOfUserOneOfOfUserNotFoundErrorCodeOrPostNotFoundErrorCode =
  | UserNotFoundErrorCode
  | PostNotFoundErrorCode;

export const postsVotesResponseAddVoteOnBehalfOfUserOneOfOfUserNotFoundErrorCodeOrPostNotFoundErrorCodeSchema: Schema<PostsVotesResponseAddVoteOnBehalfOfUserOneOfOfUserNotFoundErrorCodeOrPostNotFoundErrorCode> =
  s.of<PostsVotesResponseAddVoteOnBehalfOfUserOneOfOfUserNotFoundErrorCodeOrPostNotFoundErrorCode>(
    s.union([s.lazy(() => userNotFoundErrorCodeSchema), s.lazy(() => postNotFoundErrorCodeSchema)]),
  );
