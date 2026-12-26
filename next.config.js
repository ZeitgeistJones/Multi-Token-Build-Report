/** @type {import('next').NextConfig} */
const nextConfig = {
  async redirects() {
    return [
      {
        source: '/context',
        destination: '/how-we-score#context',
        permanent: false,
      },
      {
        source: '/benefits',
        destination: '/admin#admin-benefits',
        permanent: false,
      },
      {
        source: '/yesterdays-builds',
        destination: '/',
        permanent: true,
      },
      {
        source: '/daily-loop',
        destination: '/',
        permanent: true,
      },
      {
        source: '/daily-loop/:path*',
        destination: '/',
        permanent: true,
      },
    ]
  },
  webpack: (config) => {
    config.resolve.alias = {
      ...config.resolve.alias,
      '@metamask/sdk': false,
      '@react-native-async-storage/async-storage': false,
      'pino-pretty': false,
    }
    return config
  },
}
module.exports = nextConfig
