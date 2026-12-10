import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  devIndicators: false,
  images: {
    remotePatterns: [
      // Supabase Storage public URLs:
      // https://<project-ref>.supabase.co/storage/v1/object/public/<bucket>/<path>
      { protocol: "https", hostname: "*.supabase.co" },
    ],
  },
};

export default nextConfig;
