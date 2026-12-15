import { vi } from "vitest";

/**
 * Compatibility shim for the existing tests in tests/ (which must not be
 * modified): they were written against Jest's global `jest` object
 * (`jest.fn()`, `jest.spyOn()`, `jest.resetModules()`), while the runner is
 * Vitest. Vitest's `vi` object provides equivalents for all of those, so
 * expose it under the `jest` name.
 */
(globalThis as Record<string, unknown>).jest = vi;
