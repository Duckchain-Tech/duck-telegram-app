/** @type {import('next').NextConfig} */
const nextConfig = {
  output: "export",
  images: {
    unoptimized: true,
  },
  // to use Lingui macros
  experimental: {
    // swcPlugins: [["@lingui/swc-plugin", {}]],
  },
  webpack: (config) => {
    config.resolve.fallback = {
      fs: false,
      os: false,
      path: false,
      child_process: false,
      net: false,
      tls: false,
      http2: false,
    };

    return config;
  },
};

export default nextConfig;
