import { defineConfig, loadEnv } from "vite";
import react from "@vitejs/plugin-react";
import viteCommonjs from "vite-plugin-commonjs";
import path from "path";

export default defineConfig(({ command, mode }) => {
  // Load environment variables based on the mode
  const env = loadEnv(mode, process.cwd());

  // Reduce environment variables into an object for `define`
  const defineEnv = Object.keys(env).reduce(
    (acc: Record<string, string>, key: string) => {
      acc[`process.env.${key}`] = JSON.stringify(env[key]);
      return acc;
    },
    {}
  );

  return {
    plugins: [react(), viteCommonjs()],
    test: {
      globals: true,
      environment: "jsdom",
      setupFiles: "./tests/setupTests.ts",
      coverage: {
        reporter: ["cobertura", "text-summary", "html"],
      },
    },
    build: {
      outDir: "dist", // Set the output directory to 'dist'
    },
    optimizeDeps: {
      include: ["rsuite","react-big-calendar"], // Add large packages to pre-bundle
    },
    resolve: {
      alias: {
        "@": path.resolve(__dirname, "src"),
      },
    },
    define: {
      ...defineEnv,
    },
    server:{
      allowedHosts: ["minijust.nss.dev.huzalabs.com"],
    }
  };
});
