/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    domains: ['res.cloudinary.com', 'github.com', 'raw.githubusercontent.com'],
  },
  reactStrictMode: true,
};

module.exports = nextConfig;
