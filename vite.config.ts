import { defineConfig } from "vite";
import react from "@vitejs/plugin-react-swc";
import path from "path";
import { VitePWA } from "vite-plugin-pwa";

// Build-time version id (UTC timestamp). Re-stamped every production build.
const BUILD_ID = new Date().toISOString();

// Tiny plugin that writes /version.json into the build output so the
// running app can poll it and detect when a fresher version is live.
function emitVersionFile() {
  return {
    name: "tb-emit-version-json",
    apply: "build" as const,
    generateBundle() {
      // @ts-ignore - rollup plugin context
      this.emitFile({
        type: "asset",
        fileName: "version.json",
        source: JSON.stringify({ version: BUILD_ID }, null, 2),
      });
    },
  };
}

// Stamp the entry script tag with the build id so even the bootstrap URL
// changes per deploy. Belt-and-suspenders cache busting on top of hashed
// asset filenames.
function stampEntryHtml() {
  return {
    name: "tb-stamp-entry-html",
    transformIndexHtml(html: string) {
      const v = encodeURIComponent(BUILD_ID);
      return html
        // Only stamp the dev entry. Never query-stamp the built entry chunk:
        // lazy chunks import it without the query, which evaluates the app twice
        // (two React roots on #root -> removeChild/insertBefore crashes).
        .replace(/(src=")(\/src\/main\.tsx)(")/g, `$1$2?v=${v}$3`);
    },
  };
}

// https://vitejs.dev/config/
export default defineConfig(({ mode }) => ({
  server: {
    host: "::",
    port: 8080,
    hmr: {
      overlay: false,
    },
  },
  plugins: [
    react(),
    emitVersionFile(),
    stampEntryHtml(),
    // Offline + repeat-visit caching. Registration only via src/lib/pwa/register.ts
    // (refuses dev, preview hosts and iframes).
    VitePWA({
      registerType: "autoUpdate",
      injectRegister: null,
      devOptions: { enabled: false },
      filename: "sw.js",
      manifest: false,
      workbox: {
        maximumFileSizeToCacheInBytes: 8 * 1024 * 1024,
        globPatterns: ["**/*.css", "favicon.png"],
        navigateFallback: "/index.html",
        navigateFallbackDenylist: [/^\/~oauth/, /^\/version\.json/],
        cleanupOutdatedCaches: true,
        runtimeCaching: [
          {
            urlPattern: ({ request, url }) => request.mode === "navigate" && !url.pathname.startsWith("/~oauth"),
            handler: "NetworkFirst",
            options: { cacheName: "tb-pages", networkTimeoutSeconds: 4 },
          },
          {
            // Hashed app code: cached as pages are visited, so they reopen offline.
            urlPattern: ({ url, sameOrigin }) => sameOrigin && url.pathname.startsWith("/assets/"),
            handler: "CacheFirst",
            options: { cacheName: "tb-assets", expiration: { maxEntries: 600, maxAgeSeconds: 60 * 60 * 24 * 30 } },
          },
          {
            urlPattern: /^https:\/\/fonts\.(googleapis|gstatic)\.com\/.*/,
            handler: "StaleWhileRevalidate",
            options: { cacheName: "tb-fonts", expiration: { maxEntries: 30, maxAgeSeconds: 60 * 60 * 24 * 365 } },
          },
        ],
      },
    }),
  ].filter(Boolean),
  define: {
    __TB_BUILD_ID__: JSON.stringify(BUILD_ID),
  },
  // Production: single-line minified output, mangled names, no comments,
  // no source maps, no console/debugger — the shipped code exposes no readable source.
  build: {
    sourcemap: false,
    minify: "esbuild",
    cssMinify: true,
    // Shipped files are named by content hash only, so file names never
    // reveal page, feature or library names.
    rollupOptions: {
      output: {
        entryFileNames: "assets/[hash].js",
        chunkFileNames: "assets/[hash].js",
        assetFileNames: "assets/[hash][extname]",
        // Stable shared vendor chunks: cached across deploys, downloaded in parallel.
        manualChunks(id: string) {
          if (!id.includes("node_modules")) return undefined;
          if (/[\\/]node_modules[\\/](react|react-dom|scheduler|react-router|react-router-dom|@remix-run)[\\/]/.test(id)) return "vendor-react";
          if (id.includes("@supabase")) return "vendor-supabase";
          if (id.includes("@tanstack")) return "vendor-query";
          if (id.includes("@radix-ui")) return "vendor-ui";
          return undefined;
        },
      },
    },
  },
  esbuild: mode === "production"
    ? { drop: ["console", "debugger"], legalComments: "none", minifyIdentifiers: true, minifySyntax: true, minifyWhitespace: true }
    : undefined,
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
    dedupe: ["react", "react-dom", "react/jsx-runtime", "react/jsx-dev-runtime", "@tanstack/react-query", "@tanstack/query-core"],
  },
}));
