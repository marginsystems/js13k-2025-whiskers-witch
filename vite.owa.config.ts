import { defineConfig } from "vite";
import typescriptPlugin from "@rollup/plugin-typescript";
import { defaultTerserOptions } from "./terser.config";

export default defineConfig({
  base: "",
  plugins: [typescriptPlugin()],
  esbuild: false,
  build: {
    minify: "terser",
    target: "es2024",
    modulePreload: { polyfill: false },
    assetsInlineLimit: 800,
    assetsDir: "",
    rollupOptions: { output: { inlineDynamicImports: true, manualChunks: undefined, assetFileNames: "[name].[ext]" } },
    terserOptions: defaultTerserOptions,
  },
});
