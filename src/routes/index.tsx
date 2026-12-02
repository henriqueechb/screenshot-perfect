import { createFileRoute } from "@tanstack/react-router";
import { HomePage } from "@/features/aerofood/home";
import { images } from "@/features/aerofood/data";

// The home route ships no og:image, so serve-time hosting can inject the
// project's social preview (explicit og:image or latest screenshot).
export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "AeroFood — Sua fome ganhou asas" },
      {
        name: "description",
        content:
          "Explore restaurantes do Recife Antigo e experimente o futuro do delivery por drones na AeroFood.",
      },
      { property: "og:title", content: "AeroFood — Sua fome ganhou asas" },
      {
        property: "og:description",
        content: "Seus restaurantes favoritos, agora pelo céu. Conheça a AeroFood no Recife.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { property: "og:image", content: images.hero },
      { name: "twitter:image", content: images.hero },
    ],
  }),
  component: HomePage,
});
