import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Cidadão Claro — Transparência e Serviços Públicos",
    short_name: "Cidadão Claro",
    description:
      "Todos os serviços públicos, portais da transparência, gastos da sua cidade e representantes em Brasília explicados em português simples.",
    start_url: "/",
    display: "standalone",
    orientation: "portrait",
    background_color: "#F7F8F5",
    theme_color: "#0B6E4F",
    lang: "pt-BR",
    categories: ["government", "utilities", "education"],
    icons: [
      {
        src: "/icons/icon-192.png",
        sizes: "192x192",
        type: "image/png",
        purpose: "any",
      },
      {
        src: "/icons/icon-192.png",
        sizes: "192x192",
        type: "image/png",
        purpose: "maskable",
      },
      {
        src: "/icons/icon-512.png",
        sizes: "512x512",
        type: "image/png",
        purpose: "any",
      },
      {
        src: "/icons/icon-512.png",
        sizes: "512x512",
        type: "image/png",
        purpose: "maskable",
      },
    ],
  };
}
