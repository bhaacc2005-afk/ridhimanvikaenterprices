import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Ridhimanvika Enterprises",
    short_name: "Ridhimanvika",
    description:
      "Welcome to Ridhimanvika Enterprises. Visit our official website to explore our services, learn about our business and get in touch with our team.",
    start_url: "/",
    display: "standalone",
    background_color: "#142B45",
    theme_color: "#142B45",
    icons: [
      {
        src: "/favicon.png",
        sizes: "192x192",
        type: "image/png",
      },
      {
        src: "/icon-512.png",
        sizes: "512x512",
        type: "image/png",
      },
      {
        src: "/favicon.ico",
        sizes: "48x48",
        type: "image/x-icon",
      },
    ],
  };
}
