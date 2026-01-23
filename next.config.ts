import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  i18n: {
    locales: ["en", "ko", "ja", "zh-CN", "zh-TW", "es"],
    defaultLocale: "en",
  },
};

export default nextConfig;
