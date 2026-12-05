import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CreateSiteSetupRequestBody = {
  email: string;
  password: string;
  /** This will be shown across the website on public pages and dashboard. */
  siteTitle?: string;
  name?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const createSiteSetupRequestBodyProperties: s.Shape<CreateSiteSetupRequestBody> = {
  email: s.string(),
  password: s.string(),
  siteTitle: s.optional(s.string()),
  name: s.optional(s.string()),
};

export const createSiteSetupRequestBodyInternalSchema: Schema<CreateSiteSetupRequestBody> =
  s.object<CreateSiteSetupRequestBody>(createSiteSetupRequestBodyProperties, {
    additionalProperties: s.json(),
  });

export const createSiteSetupRequestBodySchema: Schema<CreateSiteSetupRequestBody> = s.lazySchema(() =>
  s.object<CreateSiteSetupRequestBody>(
    {
      ...createSiteSetupRequestBodyProperties,
      email: s.string().check(s.email()),
    },
    { additionalProperties: s.json() },
  ),
);
