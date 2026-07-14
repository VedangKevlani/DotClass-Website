import { defineConfig } from "vitest/config";

export default defineConfig({
  test: {
    environment: "jsdom",
    setupFiles: ["./tests/setup.ts"],
    testTimeout: 1_000,
    hookTimeout: 1_000,
    fileParallelism: false,
    sequence: {
      concurrent: false,
      shuffle: false,
    },
  },
});
