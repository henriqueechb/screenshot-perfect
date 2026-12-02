import { createFileRoute } from "@tanstack/react-router";
import { ManagementPage } from "@/features/aerofood/pages";
export const Route = createFileRoute("/gestao")({
  head: () => ({
    meta: [
      { title: "Área do restaurante | AeroFood" },
      {
        name: "description",
        content: "Gerencie o cardápio e os pedidos demonstrativos de seu restaurante AeroFood.",
      },
      { property: "og:title", content: "Área do restaurante | AeroFood" },
      {
        property: "og:description",
        content: "Gerencie o cardápio e os pedidos demonstrativos de seu restaurante AeroFood.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: () => <ManagementPage />,
});
