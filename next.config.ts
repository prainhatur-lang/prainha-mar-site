import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  experimental: {
    // Habilita app/global-not-found.tsx — necessário porque o root layout
    // fica em [lang] (segmento dinâmico), caso recomendado pela doc do Next.
    globalNotFound: true,
  },
};

export default nextConfig;
