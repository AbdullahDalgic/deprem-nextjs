/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: false,
  // Başlık, açıklama, canonical ve robots her zaman <head> içinde gelsin. Varsayılanda (akışlı metadata) gövdeye
  // yazılıyordu; Lighthouse açıklamayı bulamıyor, Google da gövdedeki canonical ve robots etiketini saymıyor.
  htmlLimitedBots: /.*/,
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "deprem.wiki",
        port: "",
        pathname: "/assets/img/**",
      },
      {
        protocol: "https",
        hostname: "deprem.wiki",
        port: "",
        pathname: "/images/**",
      },
      {
        protocol: "https",
        hostname: "api.deprem.wiki",
        port: "",
        pathname: "/images/**",
      },
    ],
    deviceSizes: [640, 750, 828, 1080, 1200, 1920, 2048, 3840],

    formats: ["image/avif", "image/webp"],
  },
};

export default nextConfig;
