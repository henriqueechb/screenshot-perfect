import { createFileRoute } from "@tanstack/react-router";
import { CartPage } from "@/features/aerofood/pages";
export const Route = createFileRoute("/carrinho")({
  head: () => ({
    meta: [
      { title: "Carrinho | AeroFood" },
      {
        name: "description",
        content: "Confira produtos, quantidades e o peso do seu pedido AeroFood.",
      },
      { property: "og:title", content: "Carrinho | AeroFood" },
      {
        property: "og:description",
        content: "Confira produtos, quantidades e o peso do seu pedido AeroFood.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: () => <CartPage />,
});
