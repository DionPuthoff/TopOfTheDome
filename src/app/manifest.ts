import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "TOP OF THE DOME",
    short_name: "Dome",
    description: "Phone on your forehead. Friends shout clues. Tilt to score.",
    start_url: "/",
    display: "fullscreen",
    orientation: "any",
    background_color: "#3DB5B0",
    theme_color: "#3DB5B0",
    icons: [
      { src: "/icon-192.png", sizes: "192x192", type: "image/png" },
      { src: "/icon-512.png", sizes: "512x512", type: "image/png" },
      { src: "/icon-512.png", sizes: "512x512", type: "image/png", purpose: "maskable" },
    ],
  };
}
