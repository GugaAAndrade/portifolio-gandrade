import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  devIndicators: false,
  redirects: async () => [
    {
      source: "/projects/stockfy",
      destination: "/projects/estoqueria",
      permanent: true,
    },
  ],
  images: {
    remotePatterns: [
      // Supabase Storage public URLs:
      // https://<project-ref>.supabase.co/storage/v1/object/public/<bucket>/<path>
      { protocol: "https", hostname: "*.supabase.co" },
    ],
  },
};

export default nextConfig;
