// vite.config.ts
import { defineConfig, loadEnv } from "file:///C:/Users/joelh/Huza/nss/frontend/node_modules/vite/dist/node/index.js";
import react from "file:///C:/Users/joelh/Huza/nss/frontend/node_modules/@vitejs/plugin-react/dist/index.mjs";
import viteCommonjs from "file:///C:/Users/joelh/Huza/nss/frontend/node_modules/vite-plugin-commonjs/dist/index.mjs";
import path from "path";
var __vite_injected_original_dirname = "C:\\Users\\joelh\\Huza\\nss\\frontend";
var vite_config_default = defineConfig(({ command, mode }) => {
  const env = loadEnv(mode, process.cwd());
  const defineEnv = Object.keys(env).reduce(
    (acc, key) => {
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
        reporter: ["cobertura", "text-summary", "html"]
      }
    },
    build: {
      outDir: "dist"
      // Set the output directory to 'dist'
    },
    optimizeDeps: {
      include: ["rsuite", "react-big-calendar"]
      // Add large packages to pre-bundle
    },
    resolve: {
      alias: {
        "@": path.resolve(__vite_injected_original_dirname, "src")
      }
    },
    define: {
      ...defineEnv
    }
  };
});
export {
  vite_config_default as default
};
//# sourceMappingURL=data:application/json;base64,ewogICJ2ZXJzaW9uIjogMywKICAic291cmNlcyI6IFsidml0ZS5jb25maWcudHMiXSwKICAic291cmNlc0NvbnRlbnQiOiBbImNvbnN0IF9fdml0ZV9pbmplY3RlZF9vcmlnaW5hbF9kaXJuYW1lID0gXCJDOlxcXFxVc2Vyc1xcXFxqb2VsaFxcXFxIdXphXFxcXG5zc1xcXFxmcm9udGVuZFwiO2NvbnN0IF9fdml0ZV9pbmplY3RlZF9vcmlnaW5hbF9maWxlbmFtZSA9IFwiQzpcXFxcVXNlcnNcXFxcam9lbGhcXFxcSHV6YVxcXFxuc3NcXFxcZnJvbnRlbmRcXFxcdml0ZS5jb25maWcudHNcIjtjb25zdCBfX3ZpdGVfaW5qZWN0ZWRfb3JpZ2luYWxfaW1wb3J0X21ldGFfdXJsID0gXCJmaWxlOi8vL0M6L1VzZXJzL2pvZWxoL0h1emEvbnNzL2Zyb250ZW5kL3ZpdGUuY29uZmlnLnRzXCI7aW1wb3J0IHsgZGVmaW5lQ29uZmlnLCBsb2FkRW52IH0gZnJvbSBcInZpdGVcIjtcclxuaW1wb3J0IHJlYWN0IGZyb20gXCJAdml0ZWpzL3BsdWdpbi1yZWFjdFwiO1xyXG5pbXBvcnQgdml0ZUNvbW1vbmpzIGZyb20gXCJ2aXRlLXBsdWdpbi1jb21tb25qc1wiO1xyXG5pbXBvcnQgcGF0aCBmcm9tIFwicGF0aFwiO1xyXG5cclxuZXhwb3J0IGRlZmF1bHQgZGVmaW5lQ29uZmlnKCh7IGNvbW1hbmQsIG1vZGUgfSkgPT4ge1xyXG4gIC8vIExvYWQgZW52aXJvbm1lbnQgdmFyaWFibGVzIGJhc2VkIG9uIHRoZSBtb2RlXHJcbiAgY29uc3QgZW52ID0gbG9hZEVudihtb2RlLCBwcm9jZXNzLmN3ZCgpKTtcclxuXHJcbiAgLy8gUmVkdWNlIGVudmlyb25tZW50IHZhcmlhYmxlcyBpbnRvIGFuIG9iamVjdCBmb3IgYGRlZmluZWBcclxuICBjb25zdCBkZWZpbmVFbnYgPSBPYmplY3Qua2V5cyhlbnYpLnJlZHVjZShcclxuICAgIChhY2M6IFJlY29yZDxzdHJpbmcsIHN0cmluZz4sIGtleTogc3RyaW5nKSA9PiB7XHJcbiAgICAgIGFjY1tgcHJvY2Vzcy5lbnYuJHtrZXl9YF0gPSBKU09OLnN0cmluZ2lmeShlbnZba2V5XSk7XHJcbiAgICAgIHJldHVybiBhY2M7XHJcbiAgICB9LFxyXG4gICAge31cclxuICApO1xyXG5cclxuICByZXR1cm4ge1xyXG4gICAgcGx1Z2luczogW3JlYWN0KCksIHZpdGVDb21tb25qcygpXSxcclxuICAgIHRlc3Q6IHtcclxuICAgICAgZ2xvYmFsczogdHJ1ZSxcclxuICAgICAgZW52aXJvbm1lbnQ6IFwianNkb21cIixcclxuICAgICAgc2V0dXBGaWxlczogXCIuL3Rlc3RzL3NldHVwVGVzdHMudHNcIixcclxuICAgICAgY292ZXJhZ2U6IHtcclxuICAgICAgICByZXBvcnRlcjogW1wiY29iZXJ0dXJhXCIsIFwidGV4dC1zdW1tYXJ5XCIsIFwiaHRtbFwiXSxcclxuICAgICAgfSxcclxuICAgIH0sXHJcbiAgICBidWlsZDoge1xyXG4gICAgICBvdXREaXI6IFwiZGlzdFwiLCAvLyBTZXQgdGhlIG91dHB1dCBkaXJlY3RvcnkgdG8gJ2Rpc3QnXHJcbiAgICB9LFxyXG4gICAgb3B0aW1pemVEZXBzOiB7XHJcbiAgICAgIGluY2x1ZGU6IFtcInJzdWl0ZVwiLFwicmVhY3QtYmlnLWNhbGVuZGFyXCJdLCAvLyBBZGQgbGFyZ2UgcGFja2FnZXMgdG8gcHJlLWJ1bmRsZVxyXG4gICAgfSxcclxuICAgIHJlc29sdmU6IHtcclxuICAgICAgYWxpYXM6IHtcclxuICAgICAgICBcIkBcIjogcGF0aC5yZXNvbHZlKF9fZGlybmFtZSwgXCJzcmNcIiksXHJcbiAgICAgIH0sXHJcbiAgICB9LFxyXG4gICAgZGVmaW5lOiB7XHJcbiAgICAgIC4uLmRlZmluZUVudixcclxuICAgIH0sXHJcbiAgfTtcclxufSk7XHJcbiJdLAogICJtYXBwaW5ncyI6ICI7QUFBOFIsU0FBUyxjQUFjLGVBQWU7QUFDcFUsT0FBTyxXQUFXO0FBQ2xCLE9BQU8sa0JBQWtCO0FBQ3pCLE9BQU8sVUFBVTtBQUhqQixJQUFNLG1DQUFtQztBQUt6QyxJQUFPLHNCQUFRLGFBQWEsQ0FBQyxFQUFFLFNBQVMsS0FBSyxNQUFNO0FBRWpELFFBQU0sTUFBTSxRQUFRLE1BQU0sUUFBUSxJQUFJLENBQUM7QUFHdkMsUUFBTSxZQUFZLE9BQU8sS0FBSyxHQUFHLEVBQUU7QUFBQSxJQUNqQyxDQUFDLEtBQTZCLFFBQWdCO0FBQzVDLFVBQUksZUFBZSxHQUFHLEVBQUUsSUFBSSxLQUFLLFVBQVUsSUFBSSxHQUFHLENBQUM7QUFDbkQsYUFBTztBQUFBLElBQ1Q7QUFBQSxJQUNBLENBQUM7QUFBQSxFQUNIO0FBRUEsU0FBTztBQUFBLElBQ0wsU0FBUyxDQUFDLE1BQU0sR0FBRyxhQUFhLENBQUM7QUFBQSxJQUNqQyxNQUFNO0FBQUEsTUFDSixTQUFTO0FBQUEsTUFDVCxhQUFhO0FBQUEsTUFDYixZQUFZO0FBQUEsTUFDWixVQUFVO0FBQUEsUUFDUixVQUFVLENBQUMsYUFBYSxnQkFBZ0IsTUFBTTtBQUFBLE1BQ2hEO0FBQUEsSUFDRjtBQUFBLElBQ0EsT0FBTztBQUFBLE1BQ0wsUUFBUTtBQUFBO0FBQUEsSUFDVjtBQUFBLElBQ0EsY0FBYztBQUFBLE1BQ1osU0FBUyxDQUFDLFVBQVMsb0JBQW9CO0FBQUE7QUFBQSxJQUN6QztBQUFBLElBQ0EsU0FBUztBQUFBLE1BQ1AsT0FBTztBQUFBLFFBQ0wsS0FBSyxLQUFLLFFBQVEsa0NBQVcsS0FBSztBQUFBLE1BQ3BDO0FBQUEsSUFDRjtBQUFBLElBQ0EsUUFBUTtBQUFBLE1BQ04sR0FBRztBQUFBLElBQ0w7QUFBQSxFQUNGO0FBQ0YsQ0FBQzsiLAogICJuYW1lcyI6IFtdCn0K
