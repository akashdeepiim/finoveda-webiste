import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Finoveda — Finance for Indian Startups",
    short_name: "Finoveda",
    description: "Connected finance, accounting, compliance and CFO services for Indian startups.",
    start_url: "/",
    display: "standalone",
    background_color: "#f7f9fd",
    theme_color: "#081b45",
    icons: [{ src: "/icon.svg", sizes: "any", type: "image/svg+xml" }],
  };
}
