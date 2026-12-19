/** @type {import('next').NextConfig} */
const isGhPages = process.env.GITHUB_PAGES === "true";
const hasCustomDomain = process.env.CUSTOM_DOMAIN === "true";

const nextConfig = {
  output: "export",
  trailingSlash: true,
  basePath: isGhPages && !hasCustomDomain ? "/quicksevatools" : "",
  assetPrefix: isGhPages && !hasCustomDomain ? "/quicksevatools/" : "",
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
