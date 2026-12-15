import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/** Create board request body */
export type CreateBoardRequestBody = {
  /** Defaults to "new board". Board name should not be more than 50 characters. */
  name?: string;
  /** Board slug should be unique, if empty a unique slug will be generated. */
  url?: string;
  /** 6-digit hex color code. If empty, a randomly generated 6-digit hex color code will be used. */
  color?: string;
  /** Defaults to true */
  viewVoters?: boolean;
  /** Defaults to false */
  display?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createBoardRequestBodySchema: Schema<CreateBoardRequestBody> = s.object<CreateBoardRequestBody>(
  {
    name: s.optional(s.string()),
    url: s.optional(s.string()),
    color: s.optional(s.string()),
    viewVoters: s.optional(s.boolean()),
    display: s.optional(s.boolean()),
    _keysMap: {
      viewVoters: "view_voters",
    },
  },
  { additionalProperties: s.json() },
);
