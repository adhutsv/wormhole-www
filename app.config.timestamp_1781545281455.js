// app.config.ts
import { defineConfig } from "vinxi";
import { tanstackStart } from "@tanstack/react-start/plugin/vite";
import tailwindcss from "@tailwindcss/vite";
var app_config_default = defineConfig({
  server: {
    preset: "cloudflare-pages"
  },
  vite: {
    plugins: [tailwindcss(), ...tanstackStart()]
  }
});
export {
  app_config_default as default
};
