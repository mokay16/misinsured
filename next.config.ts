import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // Next 16 requires an explicit allowlist. 40 is used for the blurred hero backdrop.
    qualities: [40, 75],
  },
};

export default nextConfig;
