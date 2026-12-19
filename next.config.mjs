/** @type {import('next').NextConfig} */
const isGhPages = process.env.GITHUB_PAGES === "true";

const nextConfig = {
  output: "export",
  trailingSlash: true,
  basePath: isGhPages ? "/quicksevatools" : "",
  assetPrefix: isGhPages ? "/quicksevatools/" : "",
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
