import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  reactCompiler: true,
  // Explicit turbopack root to silence workspace root warning when multiple lockfiles exist
  turbopack: {
    // Use an absolute path on Windows to avoid Turbopack resolution issues
    root: 'D:/work/frontend/my-app',
  },
};

export default nextConfig;
