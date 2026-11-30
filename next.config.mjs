/** @type {import('next').NextConfig} */
const nextConfig = {
  // Site entièrement statique : le build produit des fichiers dans out/
  output: "export",
  // Sur GitHub Pages le site est servi sous /nom-du-depot (rempli par le workflow)
  basePath: process.env.PAGES_BASE_PATH || "",
};

export default nextConfig;
