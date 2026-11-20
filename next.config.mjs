/** @type {import('next').NextConfig} */
const nextConfig = {
  typescript: {
    ignoreBuildErrors: true,
  },
  images: {
    unoptimized: true,
  },
  async redirects() {
    return [
      // Keep JobHackathon and its registration API on the main domain.
      // Other root-domain routes continue to the AI app.
      {
        source: '/:path((?!jobhackathon(?:/|$)|api/jobhackathon(?:/|$)).*)',
        has: [{ type: 'host', value: '(www\\.)?jobingen\\.com' }],
        destination: 'https://ai.jobingen.com/:path*',
        permanent: false,
      },
      { source: '/pre-launch', destination: '/', permanent: true },
      { source: '/app', destination: '/dashboard', permanent: true },
      { source: '/campus-ambassador', destination: '/jobingen-club', permanent: true },
    ]
  },
}

export default nextConfig
