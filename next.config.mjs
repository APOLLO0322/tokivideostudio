/** @type {import('next').NextConfig} */
const nextConfig = {
  eslint: {
    ignoreDuringBuilds: true,
  },
  typescript: {
    ignoreBuildErrors: true,
  },
  images: {
    unoptimized: true,
  },

  /* 公開しているページは /lp ひとつに統一する。
     旧TOP（/）と旧本文ページ（/home）は中身ごと落としたが、
     名刺やSNSに貼った旧URLから来る人がいるので404にはせず、
     恒久リダイレクト（308）で /lp に送る。
     /apply と /api/apply は /lp の申し込み導線なので残す。 */
  async redirects() {
    return [
      { source: "/", destination: "/lp", permanent: true },
      { source: "/home", destination: "/lp", permanent: true },
    ];
  },
}

export default nextConfig
