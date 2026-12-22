import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",
  basePath: "/firsthand-lawn-demo",
  assetPrefix: "/firsthand-lawn-demo/",
  images: { unoptimized: true },
  trailingSlash: true,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
