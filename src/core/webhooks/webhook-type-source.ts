import { SchemaError } from "../validation/schema-error.js";
import type { WebhookRequest } from "./webhook-request.js";

/**
 * Where a webhook group reads its event type from: the spec's `discriminator.propertyPointer`,
 * which names either a path into the JSON body or a request header.
 */
export type WebhookTypeSource =
  | {
      /** The type is a field of the body, at any depth. */
      readonly kind: "body";
      /** The field names that lead from the body to the type, outermost first. */
      readonly path: readonly string[];
    }
  | {
      /** The type is a request header. */
      readonly kind: "header";
      /** The header's name, matched without regard to case. */
      readonly name: string;
    };

/**
 * Reads the event type the source points at. A body path steps only into JSON objects, one field
 * per name, and counts only when it ends on a JSON string; a header counts when the request has
 * it. Anything else throws `SchemaError`.
 */
export function resolveWebhookType(
  source: WebhookTypeSource,
  body: Readonly<Record<string, unknown>>,
  request: WebhookRequest,
): string {
  const value = source.kind === "header" ? request.header(source.name) : readPath(body, source.path);
  if (typeof value !== "string") {
    throw new SchemaError("Event body is missing the required discriminator.");
  }
  return value;
}

function readPath(body: Readonly<Record<string, unknown>>, path: readonly string[]): unknown {
  let current: unknown = body;
  for (const name of path) {
    if (current === null || typeof current !== "object" || Array.isArray(current)) {
      return undefined;
    }
    current = (current as Record<string, unknown>)[name];
  }
  return current;
}
