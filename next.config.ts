import type { NextConfig } from "next";

// Site 100 % statique : `npm run build` génère le dossier `out/`
// que l'on peut héberger n'importe où (Netlify, Vercel, cPanel, GitHub Pages...).
const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  images: { unoptimized: true },
};

export default nextConfig;
