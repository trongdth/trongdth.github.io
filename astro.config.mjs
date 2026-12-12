// @ts-check

import mdx from "@astrojs/mdx";
import sitemap from "@astrojs/sitemap";
import react from "@astrojs/react";
import { defineConfig } from "astro/config";

// https://astro.build/config
export default defineConfig({
  // Replace with your custom domain when ready
  // For GitHub Pages: https://username.github.io or https://yourdomain.com
  site: "https://code4food.work",

  integrations: [mdx(), sitemap(), react()],

  // Near-monochrome syntax theme to match the site (see UI.md)
  markdown: {
    shikiConfig: { theme: "vesper" },
  },

  // Output static files for GitHub Pages
  output: "static",

  // Base path - uncomment if deploying to a subdirectory
  // base: '/repo-name',
});
