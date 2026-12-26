/** @type {import('next').NextConfig} */
const nextConfig = {
  async redirects() {
    return [
      {
        source: '/context',
        destination: '/how-we-score#coverage',
        permanent: false,
      },
      {
        source: '/start',
        destination: '/',
        permanent: false,
      },
      {
        source: '/archives',
        destination: '/',
        permanent: false,
      },
      {
        source: '/mentions',
        destination: '/',
        permanent: false,
      },
      {
        source: '/dictionary',
        destination: '/how-we-score',
        permanent: false,
      },
      {
        source: '/utility',
        destination: '/tokens',
        permanent: false,
      },
      {
        source: '/sky',
        destination: '/',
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
