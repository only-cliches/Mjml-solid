import { resolve } from "node:path";
import { defineConfig } from "vitest/config";
import solid from "@solidjs/vite-plugin";

export default defineConfig({
  plugins: [solid()],
  resolve: {
    alias: {
      "mjml-solid": resolve(import.meta.dirname, "src/index.ts"),
    },
  },
  test: {
    include: ["test/**/*.test.ts", "test/**/*.test.tsx"],
    environment: "node",
    globals: true,
    exclude: ["test/dist/**", "test/types/**"],
  },
});
