import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "standalone",
  images: {
    // Only optimize images under public/assets — every other path is rejected by /_next/image
    localPatterns: [{ pathname: "/assets/**", search: "" }],
    // Limit the widths /_next/image will generate to what the site renders (1x + 2x):
    // tech logos are 44px (→ 48, 96) and the avatar is 208px (→ 256, 416).
    // Add sizes here if you add a larger image, or it will be capped at the largest one.
    imageSizes: [48, 96, 256, 416],
    deviceSizes: [640],
  },
};

export default nextConfig;
