import type { MetadataRoute } from "next";

// Lets Scrollbook be installed from the browser and open without browser bars.
export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Scrollbook",
    short_name: "Scrollbook",
    description: "Short, true stories. Swipe, save, read.",
    start_url: "/",
    display: "standalone",
    background_color: "#0d0c0a",
    theme_color: "#0d0c0a",
    icons: [{ src: "/apple-icon.png", sizes: "180x180", type: "image/png" }],
  };
}
