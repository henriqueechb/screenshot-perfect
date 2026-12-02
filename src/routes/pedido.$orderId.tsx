import { createFileRoute } from "@tanstack/react-router";
import { TrackingPage } from "@/features/aerofood/pages";
export const Route = createFileRoute("/pedido/$orderId")({
  head: () => ({
    meta: [
      { title: "Acompanhar pedido | AeroFood" },
      { name: "description", content: "Acompanhe as etapas de seu pedido demonstrativo AeroFood." },
      { property: "og:title", content: "Acompanhar pedido | AeroFood" },
      {
        property: "og:description",
        content: "Acompanhe as etapas de seu pedido demonstrativo AeroFood.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: DetailRoute,
});
function DetailRoute() {
  const params = Route.useParams();
  return <TrackingPage id={params.orderId} />;
}
