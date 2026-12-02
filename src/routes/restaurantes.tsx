import { createFileRoute } from "@tanstack/react-router";
import { RestaurantsPage } from "@/features/aerofood/pages";
import { z } from "zod";
export const Route = createFileRoute("/restaurantes")({
  validateSearch: z.object({
    q: z.string().optional(),
    categoria: z.string().optional(),
    perto: z.boolean().optional(),
  }),
  head: () => ({
    meta: [
      { title: "Restaurantes no Recife Antigo | AeroFood" },
      {
        name: "description",
        content: "Encontre hambúrgueres, pizzas, sushi e sabores regionais no catálogo AeroFood.",
      },
      { property: "og:title", content: "Restaurantes no Recife Antigo | AeroFood" },
      { property: "og:description", content: "Seu próximo sabor favorito está na AeroFood." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: RestaurantsRoute,
});
function RestaurantsRoute() {
  const search = Route.useSearch();
  return (
    <RestaurantsPage
      key={`${search.q ?? ""}-${search.categoria ?? ""}`}
      query={search.q ?? ""}
      category={search.categoria ?? ""}
      nearby={search.perto ?? false}
    />
  );
}
