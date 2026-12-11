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
      /* 旧サイトが載っていた cam.tokivideostudio-apollo.com。
         ロリポップから Vercel に向け直し、どのパスで来ても /lp に送る。
         host で絞らないと本体側のURLまで巻き込むので、条件を付ける。
         この規則は下の / や /home より先に置く。後ろに置くと
         cam のトップが cam/lp を経由して2回転送されてしまう。 */
      {
        source: "/:path*",
        has: [{ type: "host", value: "cam.tokivideostudio-apollo.com" }],
        destination: "https://tokivideostudio-apollo.com/lp",
        permanent: true,
      },

      { source: "/", destination: "/lp", permanent: true },
      { source: "/home", destination: "/lp", permanent: true },
    ];
  },
}

export default nextConfig
