import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  appType: "spa",
  build: {
    outDir: "build",
    sourcemap: false,
    assetsInlineLimit: 4096,
  },
  server: {
    port: 3000,
  },
  preview: {
    port: 4173,
  },
});
