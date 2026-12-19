import path from "node:path";
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import tsconfigPaths from "vite-tsconfig-paths";
import dts from "vite-plugin-dts";

export default defineConfig({
  plugins: [
    tailwindcss(),
    react(),
    tsconfigPaths(),
    dts({
      tsconfigPath: "./tsconfig.app.json",
      include: ["lib"],
      exclude: [
        "**/*.test.*",
        "**/*.stories.*",
        "lib/components/Card/Description.tsx",
        "lib/components/Dropdown/**",
        "lib/components/Layout/**",
        "lib/components/Form/**",
        "lib/components/Modal/**",
        "lib/components/Select/select.tsx",
        "lib/components/Pagination/pagination.tsx",
        "lib/components/Button/variants.ts",
        "lib/components/Tab/**",
        "lib/types/button.ts",
        "lib/foundations/**",
      ],
      insertTypesEntry: true,
    }),
  ],
  resolve: {
    alias: [
      {
        find: "@",
        replacement: path.resolve(__dirname, "lib"),
      },
    ],
  },
  build: {
    copyPublicDir: false,
    lib: {
      name: "zsanss-ui",
      fileName: "zsanss-ui",
      entry: path.resolve(__dirname, "./lib/main.ts"),
      formats: ["es", "umd"],
    },
    rollupOptions: {
      external: ["react", "react-dom", "react/jsx-runtime"],
      output: {
        globals: {
          react: "React",
          "react-dom": "ReactDOM",
          "react/jsx-runtime": "jsxRuntime",
        },
      },
    },
  },
});
