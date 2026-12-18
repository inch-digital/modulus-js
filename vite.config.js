import { defineConfig } from "vite";

// Dev: Webflow loads http://localhost:5173/src/global.js via the loader snippet.
// Build: one IIFE file at dist/main.js, served by jsDelivr from a git tag.
export default defineConfig({
  server: {
    port: 5173,
    strictPort: true,
    cors: { origin: [/\.webflow\.io$/, /\.webflow\.com$/, /^https?:\/\/localhost(:\d+)?$/] },
    hmr: { host: "localhost", protocol: "ws" },
  },
  build: {
    outDir: "dist",
    emptyOutDir: true,
    minify: true,
    sourcemap: false,
    lib: {
      entry: "src/global.js",
      name: "Modulus",
      formats: ["iife"],
      fileName: () => "main.js",
    },
  },
});
