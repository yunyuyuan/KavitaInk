import { defineConfig } from "astro/config";

export default defineConfig({
  output: "static",
  site: process.env.SITE_URL || undefined,
  trailingSlash: "always",
  server: { host: true, port: 3000 },
});
