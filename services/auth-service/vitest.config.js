
import { defineConfig } from "vitest/config";

export default defineConfig({
  test: {
    environment: "node",
    coverage: {
      provider: "v8",
      reporter: ["text", "html"],
      include: [
        "app.js",
        "config/**/*.js",
        "controllers/**/*.js",
        "middlewares/**/*.js",
        "models/**/*.js",
        "routes/**/*.js",
      ],
    },
  },
});
