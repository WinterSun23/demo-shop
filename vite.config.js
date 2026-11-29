import { readFileSync } from "node:fs";
import { defineConfig, loadEnv } from "vite";

// The browser only gets each environment's public client key. The admin key stays in this process.
export default defineConfig(async ({ mode }) => {
  const env = loadEnv(mode, process.cwd(), "");
  const config = JSON.parse(readFileSync(".flagsmith-devkit.json", "utf8"));
  const api = (env.FLAGSMITH_API_URL || config.apiUrl).replace(/\/+$/, "");
  if (!env.FLAGSMITH_ADMIN_KEY) throw new Error("FLAGSMITH_ADMIN_KEY is missing: add it to .env");

  const res = await fetch(`${api}/environments/?project=${config.projectId}`, {
    headers: { Authorization: `Api-Key ${env.FLAGSMITH_ADMIN_KEY}` },
  });
  if (!res.ok) throw new Error(`Flagsmith returned ${res.status}. Is it running, and is the key right?`);
  const body = await res.json();
  const keys = Object.fromEntries((body.results ?? body).map((e) => [e.name, e.api_key]));

  return {
    define: { __ENVIRONMENTS__: JSON.stringify(keys) },
    esbuild: { jsx: "automatic" },
    server: { port: 5173, proxy: { "/api": new URL(api).origin } },
  };
});
