import type { Metadata, Viewport } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-jakarta",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Cidadão Claro — Transparência, Direitos e Serviços Públicos em Português Simples",
  description:
    "Aplicativo cívico mobile-first que traduz portais da transparência, orçamentos de prefeituras e estados, gastos parlamentares, serviços públicos e pedidos pela LAI em linguagem simples e acessível.",
  applicationName: "Cidadão Claro",
  keywords: [
    "transparência pública",
    "linguagem simples",
    "legal design",
    "LAI",
    "Lei de Acesso à Informação",
    "serviços públicos Brasil",
    "SICONFI",
    "Câmara dos Deputados",
  ],
  openGraph: {
    title: "Cidadão Claro — O governo explicado em português simples",
    description:
      "Município, Estado e União em um só lugar: serviços do dia a dia, orçamento público ao vivo (Tesouro Nacional), gastos parlamentares e gerador de pedidos pela LAI.",
    type: "website",
    locale: "pt_BR",
  },
  appleWebApp: {
    capable: true,
    statusBarStyle: "default",
    title: "Cidadão Claro",
  },
};

export const viewport: Viewport = {
  themeColor: "#0F5132",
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
    <html lang="pt-BR" className={plusJakartaSans.variable}>
      <body className="min-h-screen antialiased">{children}</body>
    </html>
  );
}
