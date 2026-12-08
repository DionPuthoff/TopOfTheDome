import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          // Let this origin read motion/orientation sensors and hold a wake lock.
          {
            key: "Permissions-Policy",
            value: "accelerometer=(self), gyroscope=(self), magnetometer=(self), screen-wake-lock=(self)",
          },
        ],
      },
    ];
  },
};

export default nextConfig;
