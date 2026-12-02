import { createFileRoute } from "@tanstack/react-router";
import { AuthPage } from "@/features/aerofood/pages";
export const Route = createFileRoute("/login")({
  head: () => ({
    meta: [
      { title: "Login | AeroFood" },
      { name: "description", content: "Entre no perfil demonstrativo AeroFood." },
      { property: "og:title", content: "Login | AeroFood" },
      { property: "og:description", content: "Entre no perfil demonstrativo AeroFood." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: () => <AuthPage />,
});
