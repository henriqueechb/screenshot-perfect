import { createFileRoute } from "@tanstack/react-router";
import { HomePage } from "@/features/aerofood/home";
import { images } from "@/features/aerofood/data";

const heroSocialImage = `https://aerofood-delivery.vercel.app${images.hero}`;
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
      { property: "og:image", content: heroSocialImage },
      { name: "twitter:image", content: heroSocialImage },
    ],
  }),
  component: HomePage,
});
