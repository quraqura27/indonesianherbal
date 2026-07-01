import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";

export default defineConfig({
  site: "https://indonesianherbal.pages.dev",
  integrations: [sitemap()],
});
