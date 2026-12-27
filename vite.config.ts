// @lovable.dev/vite-tanstack-config already includes the following — do NOT add them manually
// or the app will break with duplicate plugins:
//   - TanStack devtools (dev-only, first), tanstackStart, viteReact, tailwindcss, tsConfigPaths,
//     nitro (build-only), VITE_* env injection, @ path alias,
//     React/TanStack dedupe, error logger plugins, and sandbox detection (port/host/strictPort).
// Never set ssr.external or resolve.external.
// Never add compression (compressPublicAssets, vite-plugin-compression).
import { defineConfig } from "@lovable.dev/vite-tanstack-config";

export default defineConfig({
  tanstackStart: {
    // SSR error wrapper — keep this pointing at src/server.ts
    server: { entry: "server" },
  },
  // Switch from the default Cloudflare Workers preset to Vercel.
  // The Vercel preset emits static assets to .output/public and a
  // Node.js function bundle to .output/server — exactly what vercel.json expects.
  nitro: {
    preset: "vercel",
  },
});
