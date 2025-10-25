/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export',
  trailingSlash: true,
  images: {
    unoptimized: true,
    loader: 'custom',
    loaderFile: './imageLoader.js',
    domains: ['res.cloudinary.com', 'github.com', 'raw.githubusercontent.com'],
  },
  reactStrictMode: true,
};

module.exports = nextConfig;
