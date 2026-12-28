import { beforeAll, beforeEach, afterEach, vi } from "vitest";
import "@testing-library/jest-dom/vitest";

beforeAll(() => {
  if (!process.env.NODE_ENV) {
    Object.defineProperty(process.env, "NODE_ENV", {
      value: "test",
      writable: true,
    });
  }

  process.env.BETTER_AUTH_URL = process.env.BETTER_AUTH_URL || "http://localhost:3000";
  process.env.BETTER_AUTH_SECRET =
    process.env.BETTER_AUTH_SECRET || "test-secret-key-for-testing-only";
  process.env.DATABASE_URL = process.env.DATABASE_URL || "postgresql://localhost:5432/test";
});

vi.mock("server-only", () => ({}));

vi.mock("next/navigation", () => ({
  useRouter: vi.fn(() => ({
    push: vi.fn(),
    replace: vi.fn(),
    refresh: vi.fn(),
    back: vi.fn(),
    forward: vi.fn(),
    prefetch: vi.fn(),
  })),
  usePathname: vi.fn(() => "/"),
  useSearchParams: vi.fn(() => new URLSearchParams()),
}));

const originalConsole = {
  log: console.log,
  error: console.error,
  warn: console.warn,
  info: console.info,
};

beforeEach(() => {
  vi.clearAllMocks();
  console.error = vi.fn();
  console.warn = vi.fn();
  console.log = vi.fn();
  console.info = vi.fn();
});

afterEach(() => {
  vi.restoreAllMocks();
  console.log = originalConsole.log;
  console.error = originalConsole.error;
  console.warn = originalConsole.warn;
  console.info = originalConsole.info;
});

declare global {
  var testUtils: {
    enableConsoleLogs: () => void;
    disableConsoleLogs: () => void;
  };
}

global.testUtils = {
  enableConsoleLogs: () => {
    console.log = originalConsole.log;
    console.error = originalConsole.error;
    console.warn = originalConsole.warn;
    console.info = originalConsole.info;
  },
  disableConsoleLogs: () => {
    console.error = vi.fn();
    console.warn = vi.fn();
    console.log = vi.fn();
    console.info = vi.fn();
  },
};
