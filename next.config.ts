import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  // output: 'export', // 静的エクスポートが必要な場合はコメントアウトを外す
  eslint: {
    ignoreDuringBuilds: true, // ビルド時のリントエラーを無視
  },
};

export default nextConfig;
