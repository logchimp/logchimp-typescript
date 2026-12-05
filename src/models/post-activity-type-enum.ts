import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const PostActivityTypeEnum = {
  Comment: "comment",
} as const;
export type PostActivityTypeEnum =
  | (typeof PostActivityTypeEnum)[keyof typeof PostActivityTypeEnum]
  | (string & {});

export const postActivityTypeEnumSchema: EnumSchema<PostActivityTypeEnum> =
  s.enumOf<PostActivityTypeEnum>(PostActivityTypeEnum);
