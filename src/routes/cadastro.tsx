import { createFileRoute } from "@tanstack/react-router";
import { AuthPage } from "@/features/aerofood/pages";
export const Route = createFileRoute("/cadastro")({
  head: () => ({
    meta: [
      { title: "Cadastro | AeroFood" },
      { name: "description", content: "Crie seu perfil demonstrativo na AeroFood." },
      { property: "og:title", content: "Cadastro | AeroFood" },
      { property: "og:description", content: "Crie seu perfil demonstrativo na AeroFood." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: () => <AuthPage signup />,
});
