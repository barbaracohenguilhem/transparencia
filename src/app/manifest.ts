import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Cidadão Claro — Transparência e Direitos",
    short_name: "Cidadão Claro",
    description:
      "Serviços públicos, dinheiro da sua cidade e do seu estado, deputados e pedidos pela LAI em português simples.",
    start_url: "/",
    display: "standalone",
    orientation: "portrait",
    background_color: "#F7F6F1",
    theme_color: "#0F5132",
    lang: "pt-BR",
    categories: ["government", "education", "utilities"],
    icons: [
      {
        src: "/icon.svg",
        sizes: "any",
        type: "image/svg+xml",
        purpose: "any",
      },
      {
        src: "/icon-192.png",
        sizes: "192x192",
        type: "image/png",
        purpose: "any",
      },
      {
        src: "/icon-512.png",
        sizes: "512x512",
        type: "image/png",
        purpose: "maskable",
      },
    ],
  };
}
