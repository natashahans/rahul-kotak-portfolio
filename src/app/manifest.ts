import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Rahul Kotak — Visual Art Director & Senior AI Filmmaker",
    short_name: "Rahul Kotak",
    description:
      "Cinematic product commercials, brand films and CGI campaigns for brands worldwide.",
    start_url: "/",
    display: "standalone",
    background_color: "#ffffff",
    theme_color: "#c9fe53",
    icons: [{ src: "/icon.svg", sizes: "any", type: "image/svg+xml" }],
  };
}
