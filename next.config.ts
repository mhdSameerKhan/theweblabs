import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    return [{ source: "/lab", destination: "/portfolio", permanent: true }];
  },
};

export default nextConfig;
