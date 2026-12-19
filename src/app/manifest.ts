import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Abdul Rehman Khan — Portfolio",
    short_name: "Abdul Rehman",
    description: "AI Engineer and Full-Stack Developer portfolio.",
    start_url: "/",
    scope: "/",
    display: "standalone",
    background_color: "#E3FDFD",
    theme_color: "#71C9CE",
    icons: [
      {
        src: "/icon-192.png",
        sizes: "192x192",
        type: "image/png",
      },
      {
        src: "/icon-512.png",
        sizes: "512x512",
        type: "image/png",
        purpose: "any",
      },
      {
        src: "/icon-maskable-512.png",
        sizes: "512x512",
        type: "image/png",
        purpose: "maskable",
      },
    ],
  };
}
