import type {NextConfig} from 'next';
devIndicators: false

const nextConfig = {
  // ↓ Esto desactiva los indicadores de desarrollo (legacy). Next lo ignorará si tu versión no lo usa,
  //   pero no romperá el build.
  devIndicators: false,

  typescript: {
    ignoreBuildErrors: true,
  },
  eslint: {
    ignoreDuringBuilds: true,
  },

  images: {
    // Si usas next/image con URLs externas, deja un patrón amplio:
    remotePatterns: [{ protocol: 'https', hostname: '**' }],

    // (Opcional) Si solo usas CSS `background-image`, esto no es necesario.
    // (Opcional) Emergencia: activa esto si tienes problemas de optimización en dev
    // unoptimized: true,
  },
};

export default nextConfig;