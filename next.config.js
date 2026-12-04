/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "http",
        hostname: "localhost",
        port: "5077",
        pathname: "/**",
      },
      {
        protocol: "https",
        hostname: "merorealstateapi.ism.com.np",
        pathname: "/**",
      },
    ],
  },
};

module.exports = nextConfig;
