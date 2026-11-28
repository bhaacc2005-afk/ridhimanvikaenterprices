import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Ridhimanvika Enterprises",
    short_name: "Ridhimanvika",
    description:
      "Official website of M/S Ridhimanvika Enterprises - Multi-service contracting, transport, manpower, facility management, and distribution.",
    start_url: "/",
    display: "standalone",
    background_color: "#142B45",
    theme_color: "#142B45",
    icons: [
      {
        src: "/favicon.ico",
        sizes: "any",
        type: "image/x-icon",
      },
    ],
  };
}
