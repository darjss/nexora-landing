import alchemy from "alchemy/cloudflare/astro";
import tailwindcss from "@tailwindcss/vite";
import { defineConfig } from "astro/config";
import react from "@astrojs/react";

// https://astro.build/config
export default defineConfig({
  output: "server",
  adapter: alchemy(),
  integrations: [react()],
  vite: {
    plugins: [tailwindcss()],
  },
});
