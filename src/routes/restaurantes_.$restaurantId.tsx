import { createFileRoute } from "@tanstack/react-router";
import { MenuPage } from "@/features/aerofood/pages";
import { restaurants } from "@/features/aerofood/data";
export const Route = createFileRoute("/restaurantes_/$restaurantId")({
  head: ({ params }) => {
    const restaurant = restaurants.find((r) => r.id === params.restaurantId);
    const title = `${restaurant?.name ?? "Cardápio"} | AeroFood`;
    const description =
      restaurant?.description ?? "Conheça os pratos e sabores dos restaurantes AeroFood.";
    return {
      meta: [
        { title },
        { name: "description", content: description },
        { property: "og:title", content: title },
        { property: "og:description", content: description },
        { property: "og:type", content: "website" },
        { name: "twitter:card", content: "summary_large_image" },
        ...(restaurant
          ? [
              { property: "og:image", content: restaurant.image },
              { name: "twitter:image", content: restaurant.image },
            ]
          : []),
      ],
    };
  },
  component: DetailRoute,
});
function DetailRoute() {
  const params = Route.useParams();
  return <MenuPage id={params.restaurantId} />;
}
