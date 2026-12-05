import type { ClientOptions } from "./client-options.js";
import type { ServerBase, UrlTemplate } from "./core/api-request.js";
import { resolveBaseUrl } from "./core/url.js";
import * as s from "./core/validation/index.js";
import { Protocol, protocolSchema } from "./models/protocol.js";

export type Servers = {
  default: (subPath: string) => UrlTemplate;
};

const serverSchemas = {
  baseUrl: s.of(s.defaulted(s.string(), "{protocol}://{host-with-port}/api/v1")),
  protocol: s.of(s.defaulted(protocolSchema, Protocol.Http)),
  hostWithPort: s.of(s.defaulted(s.string(), "localhost:8000")),
};

export function buildServers(options: ClientOptions): Servers {
  const base = {
    default: resolveBaseUrl(defaultServer(options)),
  };
  return {
    default: (subPath) => ({ baseUrl: base.default, subPath }),
  };
}

function defaultServer(options: ClientOptions): ServerBase {
  return {
    baseUrl: serverSchemas.baseUrl.decode(options.serverOptions?.baseUrl),
    variables: {
      protocol: serverSchemas.protocol.decode(options.serverOptions?.protocol),
      "host-with-port": serverSchemas.hostWithPort.decode(options.serverOptions?.hostWithPort),
    },
  };
}
