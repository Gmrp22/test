import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  images: {
    // 🛑 Reemplaza 'domains' con 'remotePatterns'
    remotePatterns: [
      {
        protocol: 'https', // Debe ser 'http' o 'https'
        hostname: 'raw.githubusercontent.com', // El dominio sin 'https://'
        // pathname: '/PokeAPI/sprites/**', // Opcional: para restringir el path
      },
    ],
  },
};

export default nextConfig;