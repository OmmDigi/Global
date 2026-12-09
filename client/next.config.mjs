import redirects from "./redirects.mjs";

/** @type {import('next').NextConfig} */
const nextConfig = {
  images: { unoptimized: true }, // Generates a static `out/` folder
  redirects,
  // Render <title>/<meta> inside <head> for every visitor instead of streaming them into the
  // body (Next 15 streams metadata of dynamic pages to browsers and Googlebot). The root layout
  // already waits for the same Meta Admin API call, so this adds no delay.
  htmlLimitedBots: /.*/,
};

export default nextConfig;
