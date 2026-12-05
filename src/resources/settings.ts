import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import { noneAuth } from "../core/auth/schemes.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  getSiteSettingsLabsResponseBodySchema,
  type GetSiteSettingsLabsResponseBody,
} from "../models/get-site-settings-labs-response-body.js";
import {
  getSiteSettingsResponseBodySchema,
  type GetSiteSettingsResponseBody,
} from "../models/get-site-settings-response-body.js";
import {
  internalServerErrorCodeSchema,
  type InternalServerErrorCode,
} from "../models/internal-server-error-code.js";
import {
  invalidAuthHeaderErrorCodeSchema,
  type InvalidAuthHeaderErrorCode,
} from "../models/invalid-auth-header-error-code.js";
import {
  licenseValidationFailedErrorCodeSchema,
  type LicenseValidationFailedErrorCode,
} from "../models/license-validation-failed-error-code.js";
import {
  settingsLabsResponseUpdateLabsSettingsSchema,
  type SettingsLabsResponseUpdateLabsSettings,
} from "../models/unions/settings-labs-response-update-labs-settings.js";
import {
  settingsLabsResponseSchema,
  type SettingsLabsResponse,
} from "../models/unions/settings-labs-response.js";
import {
  settingsSiteResponseUpdateSiteSettingsSchema,
  type SettingsSiteResponseUpdateSiteSettings,
} from "../models/unions/settings-site-response-update-site-settings.js";
import {
  settingsSiteResponseSchema,
  type SettingsSiteResponse,
} from "../models/unions/settings-site-response.js";
import {
  updateSiteSettingsLabsRequestBodySchema,
  type UpdateSiteSettingsLabsRequestBody,
} from "../models/update-site-settings-labs-request-body.js";
import {
  updateSiteSettingsLabsResponseBodySchema,
  type UpdateSiteSettingsLabsResponseBody,
} from "../models/update-site-settings-labs-response-body.js";
import {
  updateSiteSettingsRequestBodySchema,
  type UpdateSiteSettingsRequestBody,
} from "../models/update-site-settings-request-body.js";
import {
  updateSiteSettingsResponseBodySchema,
  type UpdateSiteSettingsResponseBody,
} from "../models/update-site-settings-response-body.js";
import {
  userNotFoundErrorCodeSchema,
  type UserNotFoundErrorCode,
} from "../models/user-not-found-error-code.js";
import type { Servers } from "../servers.js";

/**
 * Endpoints related to LogChimp settings
 */
export class Settings {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Get labs settings
   *
   * @remarks
   * Get labs settings
   *
   * @returns OK
   *
   * @throws {@link Settings.GetLabsSettingsError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link LogChimpError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getLabsSettings(
    options?: RequestOptions,
  ): ApiPromise<GetSiteSettingsLabsResponseBody, Settings.GetLabsSettingsError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/settings/labs"),
        auth: noneAuth,
        pathParams: [],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: getSiteSettingsLabsResponseBodySchema },
        errorFactory: Settings.GetLabsSettingsError,
      },
      options,
    );
  }

  /**
   * Get license information
   *
   * @remarks
   * Get license information for the LogChimp instance.
   *
   * @returns OK
   *
   * @throws {@link Settings.GetLicenseInfoError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link LogChimpError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getLicenseInfo(options?: RequestOptions): ApiPromise<undefined, Settings.GetLicenseInfoError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/license"),
        auth: this.#auth.bearerAuth,
        pathParams: [],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Settings.GetLicenseInfoError,
      },
      options,
    );
  }

  /**
   * Get site settings
   *
   * @remarks
   * Get site settings
   *
   * @returns OK
   *
   * @throws {@link Settings.GetSiteSettingsError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link LogChimpError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getSiteSettings(
    options?: RequestOptions,
  ): ApiPromise<GetSiteSettingsResponseBody, Settings.GetSiteSettingsError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/settings/site"),
        auth: this.#auth.bearerAuth,
        pathParams: [],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: getSiteSettingsResponseBodySchema },
        errorFactory: Settings.GetSiteSettingsError,
      },
      options,
    );
  }

  /**
   * Update labs settings
   *
   * @remarks
   * Update LogChimp site labs settings.
   *
   * @returns OK
   *
   * @throws {@link Settings.UpdateLabsSettingsError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link LogChimpError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  updateLabsSettings(
    request: Settings.UpdateLabsSettingsRequest = {},
    options?: RequestOptions,
  ): ApiPromise<UpdateSiteSettingsLabsResponseBody, Settings.UpdateLabsSettingsError> {
    return this.#rawClient.execute(
      {
        method: "PATCH",
        urlTemplate: this.#servers.default("/settings/labs"),
        auth: this.#auth.bearerAuth,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => updateSiteSettingsLabsRequestBodySchema)),
        },
      },
      {
        success: { kind: "json", schema: updateSiteSettingsLabsResponseBodySchema },
        errorFactory: Settings.UpdateLabsSettingsError,
      },
      options,
    );
  }

  /**
   * Update site settings
   *
   * @remarks
   * Update site settings
   *
   * @returns OK
   *
   * @throws {@link Settings.UpdateSiteSettingsError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link LogChimpError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  updateSiteSettings(
    request: Settings.UpdateSiteSettingsRequest = {},
    options?: RequestOptions,
  ): ApiPromise<UpdateSiteSettingsResponseBody, Settings.UpdateSiteSettingsError> {
    return this.#rawClient.execute(
      {
        method: "PATCH",
        urlTemplate: this.#servers.default("/settings/site"),
        auth: this.#auth.bearerAuth,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => updateSiteSettingsRequestBodySchema)),
        },
      },
      {
        success: { kind: "json", schema: updateSiteSettingsResponseBodySchema },
        errorFactory: Settings.UpdateSiteSettingsError,
      },
      options,
    );
  }
}

export namespace Settings {
  export class GetLabsSettingsError extends ApiError {
    declare readonly payload: Declared<"internalServerErrorCode", InternalServerErrorCode> | Undeclared;

    static readonly errors: ErrorDecoders<GetLabsSettingsError> = [
      {
        on: 500,
        kind: "internalServerErrorCode",
        decode: { kind: "json", schema: internalServerErrorCodeSchema },
      },
    ];
  }

  export class GetLicenseInfoError extends ApiError {
    declare readonly payload:
      | Declared<"licenseValidationFailedErrorCode", LicenseValidationFailedErrorCode>
      | Declared<"internalServerErrorCode", InternalServerErrorCode>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetLicenseInfoError> = [
      {
        on: 403,
        kind: "licenseValidationFailedErrorCode",
        decode: { kind: "json", schema: licenseValidationFailedErrorCodeSchema },
      },
      {
        on: 500,
        kind: "internalServerErrorCode",
        decode: { kind: "json", schema: internalServerErrorCodeSchema },
      },
    ];
  }

  export class GetSiteSettingsError extends ApiError {
    declare readonly payload: Declared<"internalServerErrorCode", InternalServerErrorCode> | Undeclared;

    static readonly errors: ErrorDecoders<GetSiteSettingsError> = [
      {
        on: 500,
        kind: "internalServerErrorCode",
        decode: { kind: "json", schema: internalServerErrorCodeSchema },
      },
    ];
  }

  export type UpdateLabsSettingsRequest = {
    body?: UpdateSiteSettingsLabsRequestBody;
  };

  export class UpdateLabsSettingsError extends ApiError {
    declare readonly payload:
      | Declared<"invalidAuthHeaderErrorCode", InvalidAuthHeaderErrorCode>
      | Declared<"settingsLabsResponse", SettingsLabsResponse>
      | Declared<"settingsLabsResponseUpdateLabsSettings", SettingsLabsResponseUpdateLabsSettings>
      | Declared<"userNotFoundErrorCode", UserNotFoundErrorCode>
      | Declared<"internalServerErrorCode", InternalServerErrorCode>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateLabsSettingsError> = [
      {
        on: 400,
        kind: "invalidAuthHeaderErrorCode",
        decode: { kind: "json", schema: invalidAuthHeaderErrorCodeSchema },
      },
      { on: 401, kind: "settingsLabsResponse", decode: { kind: "json", schema: settingsLabsResponseSchema } },
      {
        on: 403,
        kind: "settingsLabsResponseUpdateLabsSettings",
        decode: { kind: "json", schema: settingsLabsResponseUpdateLabsSettingsSchema },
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

  export type UpdateSiteSettingsRequest = {
    body?: UpdateSiteSettingsRequestBody;
  };

  export class UpdateSiteSettingsError extends ApiError {
    declare readonly payload:
      | Declared<"invalidAuthHeaderErrorCode", InvalidAuthHeaderErrorCode>
      | Declared<"settingsSiteResponse", SettingsSiteResponse>
      | Declared<"settingsSiteResponseUpdateSiteSettings", SettingsSiteResponseUpdateSiteSettings>
      | Declared<"userNotFoundErrorCode", UserNotFoundErrorCode>
      | Declared<"internalServerErrorCode", InternalServerErrorCode>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateSiteSettingsError> = [
      {
        on: 400,
        kind: "invalidAuthHeaderErrorCode",
        decode: { kind: "json", schema: invalidAuthHeaderErrorCodeSchema },
      },
      { on: 401, kind: "settingsSiteResponse", decode: { kind: "json", schema: settingsSiteResponseSchema } },
      {
        on: 403,
        kind: "settingsSiteResponseUpdateSiteSettings",
        decode: { kind: "json", schema: settingsSiteResponseUpdateSiteSettingsSchema },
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
