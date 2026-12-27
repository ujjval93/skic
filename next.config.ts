import { readdirSync } from "node:fs";
import { join } from "node:path";
import type { NextConfig } from "next";

// Resolve optional gallery assets at build time, before public files move to the CDN.
const files = readdirSync(join(process.cwd(), "public"));
const extraPhotos = [4, 5].flatMap(number => {
  const file = files.find(name =>
    /^school[-_ ]?img[-_ ]?0?[45]\.(jpe?g|webp|png|avif)$/i.test(name) &&
    name.includes(String(number))
  );
  return file ? ["/" + file] : [];
});

const nextConfig: NextConfig = {
  env: { NEXT_PUBLIC_SCHOOL_PHOTOS: JSON.stringify(extraPhotos) },
  serverExternalPackages: ["read-excel-file", "unzipper"],
  images: {
    remotePatterns: [
      { protocol: "https", hostname: "res.cloudinary.com" },
      {
        protocol: "https",
        hostname: "images.pexels.com",
      },
    ],
  },
};

export default nextConfig;
