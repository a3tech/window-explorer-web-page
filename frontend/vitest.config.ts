import { defineConfig } from "vitest/config";
import vue from "@vitejs/plugin-vue";

export default defineConfig({
  plugins: [vue()],
  test: {
    globals: true,         // allow describe/it without import
    environment: "jsdom",  // required for Vue components
    include: ["tests/unit/**/*.spec.ts", "tests/unit/**/*.spec.vue"],
  },
});