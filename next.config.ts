import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "standalone",
  images: {
    // El sitio no muestra fotos a más de 1600px de ancho (ni el hero a pantalla completa
    // las necesita más grandes); antes se generaban variantes de hasta 3840px de más.
    deviceSizes: [640, 750, 828, 1080, 1280, 1600],
  },
};

export default nextConfig;
