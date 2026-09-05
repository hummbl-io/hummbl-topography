import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";

const root = dirname(fileURLToPath(import.meta.url));
const space = resolve(root, "../hummbl-space");

export default defineConfig({
  plugins: [react(), tailwindcss()],
  resolve: {
    alias: {
      "@": resolve(root, "src"),
      "hummbl-space": resolve(space, "src/index.ts"),
    },
  },
  server: {
    host: "0.0.0.0",
    port: 8080,
    fs: { allow: [root, space] },
  },
});
