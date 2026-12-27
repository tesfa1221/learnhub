import { defineConfig } from "vitest/config";
import react from "@vitejs/plugin-react";
import path from "node:path";
export default defineConfig({
  plugins: [react()],
  test: {
    environment: "jsdom",
    globals: true,
    setupFiles: ["./src/test/setup.ts"],
    env: { JWT_SECRET: "test-secret" },
    include: [
      "src/**/*.{test,spec}.{ts,tsx}",
      "server/src/**/*.{test,spec}.ts",
      // Server suites opt into the node environment per file via:
      //   // @vitest-environment node
    ],
  },
  resolve: {
    alias: { "@": path.resolve(__dirname, "./src") },
  },
});
