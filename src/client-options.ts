import type { SecretProvider } from "./core/auth/credentials.js";
import type { CoreClientOptions } from "./core/client-options.js";
import type { Protocol } from "./models/protocol.js";

export type ClientOptions = SdkClientOptions & CoreClientOptions;

type SdkClientOptions = ServerOptions & {
  /**
   * JWT Bearer token authentication
   *
   * @remarks
   * Unset, it is read from `LOGCHIMP_BEARER_AUTH`.
   */
  readonly bearerAuth?: SecretProvider | undefined;
};

type ServerOptions = {
  /** API URL */
  readonly serverOptions?: {
    baseUrl?: string;
    /** @default "http" */
    protocol?: Protocol;
    /** @default "localhost:8000" */
    hostWithPort?: string;
  };
};
