import { createFileRoute } from "@tanstack/react-router";
import { CheckoutPage } from "@/features/aerofood/pages";
export const Route = createFileRoute("/checkout")({
  head: () => ({
    meta: [
      { title: "Checkout | AeroFood" },
      {
        name: "description",
        content: "Confirme os detalhes de seu pedido demonstrativo AeroFood.",
      },
      { property: "og:title", content: "Checkout | AeroFood" },
      {
        property: "og:description",
        content: "Confirme os detalhes de seu pedido demonstrativo AeroFood.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: () => <CheckoutPage />,
});
