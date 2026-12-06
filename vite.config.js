import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// https://vite.dev/config/
export default defineConfig({
  // GitHub Pages project sites are served from /<repository-name>/.
  // Set VITE_BASE_PATH to that path (including both slashes) in Actions.
  base: process.env.VITE_BASE_PATH || "/",
  plugins: [react()],
  css: {
    preprocessorOptions: {
      scss: {
        // Bootstrap 5.3 still uses @import, so we silence Sass deprecation noise
        quietDeps: true,
        silenceDeprecations: [
          "import",
          "global-builtin",
          "color-functions",
          "mixed-decls",
        ],
      },
    },
  },
});
