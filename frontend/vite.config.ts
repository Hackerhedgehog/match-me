import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import rollupNodePolyFill from "rollup-plugin-node-polyfills";

import type { ProxyOptions } from "vite";

const backendTarget = "http://localhost:8080";

const proxyToBackend = (): ProxyOptions => ({
    target: backendTarget,
    changeOrigin: true,
    headers: {
        "ngrok-skip-browser-warning": "true",
    },
    // Strip browser Origin/Referer so the backend treats proxied calls as
    // same-origin server requests and never runs (or rejects) a CORS check.
    // This keeps things working no matter what the ngrok URL is.
    configure: (proxy) => {
        proxy.on("proxyReq", (proxyReq) => {
            proxyReq.removeHeader("origin");
            proxyReq.removeHeader("referer");
        });
    },
});

// https://vite.dev/config/
export default defineConfig({
    plugins: [react()],
    server: {
        host: true,
        allowedHosts: true,
        proxy: {
            "/auth": proxyToBackend(),
            "/users": proxyToBackend(),
            "/games": proxyToBackend(),
            "/connections": proxyToBackend(),
            "/messages": proxyToBackend(),
            "/images": proxyToBackend(),
            "/req": proxyToBackend(),
            "/ws": { ...proxyToBackend(), ws: true },
        },
    },
    resolve: {
        alias: {
            // Required for polyfills
            buffer: "rollup-plugin-node-polyfills/polyfills/buffer-es6",
            process: "rollup-plugin-node-polyfills/polyfills/process-es6",
        },
    },
    optimizeDeps: {
        esbuildOptions: {
            define: {
                global: "globalThis",
            },
        },
    },
    build: {
        rollupOptions: {
            plugins: [
                /*rollupNodePolyFill()*/
            ],
        },
    },
});
