import path from "node:path";
import { fileURLToPath } from "node:url";
import { defineConfig } from "vitest/config";

const rootDir = path.dirname(fileURLToPath(import.meta.url));

export default defineConfig({
  resolve: {
    alias: [
      // `@logchimp/sdk` -> src/index.ts, and `@logchimp/sdk/<path>` -> src/<path>
      // (e.g. `@logchimp/sdk/core/api-promise` -> src/core/api-promise.ts).
      // This lets the tests import the package by its published name while
      // exercising the TypeScript source directly, without a prior build.
      { find: /^@logchimp\/sdk$/, replacement: path.join(rootDir, "src/index.ts") },
      { find: /^@logchimp\/sdk\/(.+)$/, replacement: path.join(rootDir, "src/$1") },
    ],
  },
  test: {
    // The tests in tests/ use describe/test/it/expect/beforeEach/... as
    // globals (no imports), so enable Vitest's globals.
    globals: true,
    environment: "node",
    include: ["tests/**/*.test.ts"],
    setupFiles: ["./vitest.setup.ts"],
  },
});
