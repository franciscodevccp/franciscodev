import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Exportación estática para Cloudflare Pages
  output: "export",

  // Configurar imágenes para exportación estática
  images: {
    unoptimized: true,
  },

  // Página 404 propia (app/global-not-found.tsx). Hace falta activarla porque
  // el sitio tiene dos layouts raíz (es y en) y ninguno envuelve una dirección
  // que no existe.
  experimental: {
    globalNotFound: true,
  },
};

export default nextConfig;
  