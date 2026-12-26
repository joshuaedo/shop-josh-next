/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  transpilePackages: ['geist'],
  headers: async () => [
    {
      // Give a changed picture a new file name: browsers keep these for a year
      source: '/bedroom/:file',
      headers: [
        { key: 'Cache-Control', value: 'public, max-age=31536000, immutable' },
      ],
    },
  ],
  images: {
    // Product pictures. The bedroom is in public/bedroom, already resized.
    remotePatterns: [
      { protocol: 'https', hostname: 'res.cloudinary.com', pathname: '/**' },
    ],
    // Uploaded pictures never change, so keep the resized copies for a month
    minimumCacheTTL: 60 * 60 * 24 * 31,
    imageSizes: [64, 128, 256, 384],
    deviceSizes: [640, 828, 1200, 1920],
  },
};

export default nextConfig;
