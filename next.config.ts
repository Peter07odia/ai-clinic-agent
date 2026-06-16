import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "www.valleyviewmedical.ca",
        pathname: "/images/**",
      },
    ],
  },
  async redirects() {
    return [
      {
        source: "/pharmacy",
        destination: "/locations",
        permanent: true,
      },
    ]
  },
}

export default nextConfig;
