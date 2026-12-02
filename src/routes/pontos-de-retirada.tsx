import { createFileRoute } from "@tanstack/react-router";
import { PickupPage } from "@/features/aerofood/pages";
export const Route = createFileRoute("/pontos-de-retirada")({
  head: () => ({
    meta: [
      { title: "Pontos de retirada | AeroFood" },
      {
        name: "description",
        content: "Escolha um ponto autorizado de retirada AeroFood no Recife Antigo.",
      },
      { property: "og:title", content: "Pontos de retirada | AeroFood" },
      {
        property: "og:description",
        content: "Escolha um ponto autorizado de retirada AeroFood no Recife Antigo.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: () => <PickupPage />,
});
