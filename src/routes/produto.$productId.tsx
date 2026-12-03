import { createFileRoute } from "@tanstack/react-router";
import { ProductPage } from "@/features/aerofood/pages";
import { products } from "@/features/aerofood/data";
export const Route = createFileRoute("/produto/$productId")({
  head: ({ params }) => {
    const product = products.find((p) => p.id === params.productId);
    const title = `${product?.name ?? "Detalhes do prato"} | AeroFood`;
    const description =
      product?.description ?? "Confira ingredientes, preço e peso dos pratos AeroFood.";
    return {
      meta: [
        { title },
        { name: "description", content: description },
        { property: "og:title", content: title },
        { property: "og:description", content: description },
        { property: "og:type", content: "website" },
        { name: "twitter:card", content: "summary_large_image" },
        ...(product?.image
          ? [
              {
                property: "og:image",
                content: `https://aerofood-delivery.vercel.app${product.image}`,
              },
              {
                name: "twitter:image",
                content: `https://aerofood-delivery.vercel.app${product.image}`,
              },
            ]
          : []),
      ],
    };
  },
  component: DetailRoute,
});
function DetailRoute() {
  const params = Route.useParams();
  return <ProductPage id={params.productId} />;
}
