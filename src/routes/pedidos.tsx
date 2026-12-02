import { createFileRoute } from "@tanstack/react-router";
import { OrdersPage } from "@/features/aerofood/pages";
export const Route = createFileRoute("/pedidos")({
  head: () => ({
    meta: [
      { title: "Meus pedidos | AeroFood" },
      {
        name: "description",
        content: "Consulte seu histórico de pedidos demonstrativos AeroFood.",
      },
      { property: "og:title", content: "Meus pedidos | AeroFood" },
      {
        property: "og:description",
        content: "Consulte seu histórico de pedidos demonstrativos AeroFood.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: () => <OrdersPage />,
});
