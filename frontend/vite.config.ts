import { defineConfig } from "vite";
import vue from "@vitejs/plugin-vue";

console.log(">>> VITE CONFIG LOADED <<<");

export default defineConfig({
  plugins: [vue()]
});
