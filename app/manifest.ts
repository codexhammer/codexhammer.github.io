import type { MetadataRoute } from "next";

export const dynamic = "force-static";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Appan Rakaraddi — AI Researcher Portfolio",
    short_name: "Appan Rakaraddi",
    description:
      "Academic and research portfolio of Appan Rakaraddi, Postdoctoral Fellow at IISc Bengaluru specializing in Computer Vision, Graph Neural Networks, Continual Learning, and Few-shot Learning.",
    start_url: "/",
    display: "standalone",
    background_color: "#ffffff",
    theme_color: "#111827",
    icons: [
      {
        src: "/favicon.ico",
        sizes: "any",
        type: "image/x-icon",
      },
    ],
  };
}
