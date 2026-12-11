/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    unoptimized: true,
  },
  async headers() {
    return [
      {
        // Agentic Resource Discovery. Crawlers and Lighthouse look for this
        // header to find the ARD manifest without guessing the path.
        source: '/:path*',
        headers: [
          {
            key: 'Link',
            value:
              '</llms.txt>; rel="service-doc", ' +
              '</.well-known/llms-full.txt>; rel="describedby", ' +
              '</.well-known/api-catalog>; rel="api-catalog", ' +
              '<https://goodbotai.tech/.well-known/ard.json>; rel="ard"',
          },
        ],
      },
      {
        source: '/.well-known/:path*',
        headers: [{ key: 'Access-Control-Allow-Origin', value: '*' }],
      },
      {
        source: '/llms.txt',
        headers: [{ key: 'Content-Type', value: 'text/plain; charset=utf-8' }],
      },
    ]
  },
  // goodbotai.tech/bitcoinhub used to 404. BitcoinHub lives on its own subdomain.
  // Temporary (307) so the target can change later without browsers caching it.
  async redirects() {
    return [
      { source: '/bitcoinhub', destination: 'https://bitcoinhub.goodbotai.tech', permanent: false },
      { source: '/bitcoinhub/:path*', destination: 'https://bitcoinhub.goodbotai.tech/:path*', permanent: false },
    ]
  },
}

module.exports = nextConfig
