import type { Metadata, Viewport } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const jakarta = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Cidadão Claro — O governo explicado em português simples",
  description:
    "Transforma portais da transparência, orçamentos públicos, dados parlamentares e serviços do Município, Estado e Governo Federal em algo simples, acessível e com leitura em voz alta.",
  manifest: "/manifest.webmanifest",
  appleWebApp: {
    capable: true,
    statusBarStyle: "default",
    title: "Cidadão Claro",
  },
  openGraph: {
    title: "Cidadão Claro — Transparência e Serviços Públicos Sem Juridiquês",
    description:
      "Município, Estado e União em linguagem simples, com dados oficiais ao vivo (Tesouro Nacional, Câmara e Senado), leitura em voz alta e gerador de pedido LAI.",
    type: "website",
    locale: "pt_BR",
  },
};

export const viewport: Viewport = {
  themeColor: "#0B6E4F",
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR" data-font="normal" data-contrast="normal" className={jakarta.variable}>
      <head>
        <link rel="icon" href="/icons/icon-192.png" />
        <link rel="apple-touch-icon" href="/icons/icon-192.png" />
      </head>
      <body className="min-h-dvh antialiased selection:bg-[#0B6E4F] selection:text-white">
        {children}
      </body>
    </html>
  );
}
