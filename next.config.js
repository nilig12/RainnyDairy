const path = require("path");

/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    formats: ["image/avif", "image/webp"],
    domains: [
      // Add your CloudFront domain here after setup
      // e.g. "xxxx.cloudfront.net"
    ],
    remotePatterns: [
      {
        protocol: "https",
        hostname: "*.cloudfront.net",
      },
      {
        protocol: "https",
        hostname: "lh3.googleusercontent.com", // Google avatar
      },
      {
        protocol: "https",
        hostname: "avatars.githubusercontent.com", // GitHub avatar
      },
    ],
  },
  webpack(config, { dev }) {
    config.resolve.alias["@"] = path.resolve(__dirname, "src");
    if (dev) {
      config.cache = false;
    }
    return config;
  },
};

module.exports = nextConfig;
