/// <reference types="vitest" />
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// Project-site base path for GitHub Pages (https://<user>.github.io/car-loan-comparator/).
// Only applied to production builds so local dev/preview and tests stay at "/".
export default defineConfig(({ command }) => ({
  base: command === "build" ? "/car-loan-comparator/" : "/",
  plugins: [react()],
  test: {
    globals: true,
    environment: "jsdom",
    setupFiles: "./src/test/setup.ts",
  },
}));
