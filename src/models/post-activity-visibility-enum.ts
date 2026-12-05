import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const PostActivityVisibilityEnum = {
  Public: "public",
  Internal: "internal",
} as const;
export type PostActivityVisibilityEnum =
  | (typeof PostActivityVisibilityEnum)[keyof typeof PostActivityVisibilityEnum]
  | (string & {});

export const postActivityVisibilityEnumSchema: EnumSchema<PostActivityVisibilityEnum> =
  s.enumOf<PostActivityVisibilityEnum>(PostActivityVisibilityEnum);
