import { createFileRoute } from "@tanstack/react-router";
import { ProfilePage } from "@/features/aerofood/pages";
export const Route = createFileRoute("/perfil")({
  head: () => ({
    meta: [
      { title: "Meu perfil | AeroFood" },
      {
        name: "description",
        content: "Gerencie seu perfil demonstrativo e suas preferências AeroFood.",
      },
      { property: "og:title", content: "Meu perfil | AeroFood" },
      {
        property: "og:description",
        content: "Gerencie seu perfil demonstrativo e suas preferências AeroFood.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: () => <ProfilePage />,
});
