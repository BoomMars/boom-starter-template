import { defineConfig } from "vitest/config";
import react from "@vitejs/plugin-react";
import tsconfigPaths from "vite-tsconfig-paths";
import path from "path";
import dotenv from "dotenv";

dotenv.config();

/**
 * Unit tests use a mocked Prisma client and do not need TEST_DATABASE_URL.
 * To add a real-DB integration project later (tiger-manager-pro pattern):
 * 1. Require TEST_DATABASE_URL and block prod identifiers
 * 2. Add a vitest `projects` entry for `__tests__/integration/**`
 * 3. Point `pnpm test:integration` at that project
 */
export default defineConfig({
  plugins: [react(), tsconfigPaths()],
  test: {
    environment: "node",
    setupFiles: ["./__tests__/setup.ts"],
    globals: true,
    env: {
      DATABASE_URL: process.env.DATABASE_URL ?? "postgresql://localhost:5432/test",
      NODE_ENV: "test",
      BETTER_AUTH_SECRET: process.env.BETTER_AUTH_SECRET || "test-secret-key-for-testing",
      BETTER_AUTH_URL: process.env.BETTER_AUTH_URL || "http://localhost:3000",
    },
    coverage: {
      provider: "v8",
      reporter: ["text", "json", "html"],
      exclude: ["node_modules/", "__tests__/", "*.config.ts", "generated/", ".next/"],
    },
    include: ["**/*.test.ts", "**/*.test.tsx"],
    exclude: ["node_modules", ".next", "out", "build", "generated", "e2e"],
    testTimeout: 30000,
    hookTimeout: 30000,
    clearMocks: true,
    mockReset: true,
    restoreMocks: true,
    isolate: true,
  },
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./"),
    },
  },
});
