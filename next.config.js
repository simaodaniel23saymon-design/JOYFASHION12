/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  i18n: {
    locales: ['pt','en'],
    defaultLocale: 'pt',
    localeDetection: false
  },
  images: { domains: ['res.cloudinary.com'] }
}
module.exports = nextConfig
