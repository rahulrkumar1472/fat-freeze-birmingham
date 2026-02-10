import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  trailingSlash: true,
  output: process.env.NEXT_OUTPUT_MODE === "export" ? "export" : undefined,
  async redirects() {
    return [
      {
        source: "/prices/:path*",
        destination: "/pricing/",
        permanent: true,
      },
      {
        source: "/contact-us/:path*",
        destination: "/contact/",
        permanent: true,
      },
      {
        source: "/treatments/fat-freezing/abdomen/:path*",
        destination: "/fat-freezing-birmingham/abdomen/",
        permanent: true,
      },
      {
        source: "/treatments/fat-freezing/flanks/:path*",
        destination: "/fat-freezing-birmingham/love-handles/",
        permanent: true,
      },
      {
        source: "/treatments/fat-freezing/inner-thighs/:path*",
        destination: "/fat-freezing-birmingham/inner-thighs/",
        permanent: true,
      },
      {
        source: "/treatments/fat-freezing/outer-thighs/:path*",
        destination: "/fat-freezing-birmingham/outer-thighs/",
        permanent: true,
      },
      {
        source: "/treatments/fat-freezing/upper-arms/:path*",
        destination: "/fat-freezing-birmingham/upper-arms/",
        permanent: true,
      },
      {
        source: "/treatments/fat-freezing/bra-fat/:path*",
        destination: "/fat-freezing-birmingham/bra-back-fat/",
        permanent: true,
      },
      {
        source: "/treatments/fat-freezing/:path*",
        destination: "/fat-freezing-birmingham/",
        permanent: true,
      },
      {
        source: "/locations/:path*",
        destination: "/contact/",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
