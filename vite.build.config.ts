import { defineConfig } from "vite";
import solid from "@solidjs/vite-plugin";

export default defineConfig({
  plugins: [solid()],
  build: {
    ssr: "src/index.ts",
    outDir: "dist",
    target: "node22",
    rolldownOptions: {
      transform: { jsx: "preserve" },
      output: {
        format: "es",
        preserveModules: true,
        preserveModulesRoot: "src",
        entryFileNames: "[name].js",
      },
    },
  },
});
