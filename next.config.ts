import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    return [
      { source: "/terms-and-conditions", destination: "/terms", permanent: true },
      {
        source: "/refund-and-cancellation-policy",
        destination: "/refund-policy",
        permanent: true,
      },
      { source: "/portfolio", destination: "/#work", permanent: true },
    ];
  },
};

export default nextConfig;
