import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";
import { postNotFoundErrorCodeSchema, type PostNotFoundErrorCode } from "../post-not-found-error-code.js";
import { userNotFoundErrorCodeSchema, type UserNotFoundErrorCode } from "../user-not-found-error-code.js";

export type VotesResponseAddVoteToPost = PostNotFoundErrorCode | UserNotFoundErrorCode;

export const votesResponseAddVoteToPostSchema: Schema<VotesResponseAddVoteToPost> =
  s.of<VotesResponseAddVoteToPost>(
    s.union([s.lazy(() => postNotFoundErrorCodeSchema), s.lazy(() => userNotFoundErrorCodeSchema)]),
  );
