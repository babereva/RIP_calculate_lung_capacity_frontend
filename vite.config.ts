import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { VitePWA } from "vite-plugin-pwa";
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const REPO_NAME = "RIP_calculate_lung_capacity_frontend";

const root = path.dirname(fileURLToPath(import.meta.url));
const certKey = path.resolve(root, "certs/cert.key");
const certCrt = path.resolve(root, "certs/cert.crt");
const https =
  fs.existsSync(certKey) && fs.existsSync(certCrt)
    ? { key: fs.readFileSync(certKey), cert: fs.readFileSync(certCrt) }
    : undefined;

const proxy = {
  "/api": {
    target: "http://localhost:8080",
    changeOrigin: true,
  },
  "/minio": {
    target: "http://localhost:9000",
    changeOrigin: true,
    rewrite: (url: string) => url.replace(/^\/minio/, ""),
  },
};

export default defineConfig(({ command }) => {
  const base = command === "build" ? `/${REPO_NAME}/` : "/";

  return {
    base,
    plugins: [
      react(),
      VitePWA({
        registerType: "autoUpdate",
        devOptions: {
          enabled: true,
        },
        includeAssets: ["icons/*", "apple-touch-icon.png"],
        workbox: {
          globPatterns: ["**/*.{js,css,html,png,svg,mp4}"],
          maximumFileSizeToCacheInBytes: 3 * 1024 * 1024,
          navigateFallbackDenylist: [/^\/api/, /^\/minio/],
        },
        manifest: {
          name: "Расчёт ДЖЕЛ: категории пациентов",
          lang: "ru",
          short_name: "ДЖЕЛ",
          description: "Категории пациентов для расчёта должной жизненной ёмкости лёгких",
          start_url: base,
          scope: base,
          display: "standalone",
          orientation: "portrait-primary",
          background_color: "#FFFFFF",
          theme_color: "#1B365D",
          icons: [
            { src: "pwa-192.png", sizes: "192x192", type: "image/png" },
            { src: "pwa-512.png", sizes: "512x512", type: "image/png" },
            { src: "pwa-512.png", sizes: "512x512", type: "image/png", purpose: "maskable" },
          ],
        },
      }),
    ],
    server: {
      host: true,
      port: 3000,
      https,
      proxy,
    },
    preview: {
      host: true,
      port: 4173,
      https,
      proxy,
    },
  };
});
