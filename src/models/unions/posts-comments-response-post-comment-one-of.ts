import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";
import { postNotFoundErrorCodeSchema, type PostNotFoundErrorCode } from "../post-not-found-error-code.js";
import { userNotFoundErrorCodeSchema, type UserNotFoundErrorCode } from "../user-not-found-error-code.js";

export type PostsCommentsResponsePostCommentOneOf = PostNotFoundErrorCode | UserNotFoundErrorCode;

export const postsCommentsResponsePostCommentOneOfSchema: Schema<PostsCommentsResponsePostCommentOneOf> =
  s.of<PostsCommentsResponsePostCommentOneOf>(
    s.union([s.lazy(() => postNotFoundErrorCodeSchema), s.lazy(() => userNotFoundErrorCodeSchema)]),
  );
