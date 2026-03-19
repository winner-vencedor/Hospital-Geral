import type { Metadata,Viewport } from "next";

import { Inter } from "next/font/google";
import "./globals.css";


export const metadata: Metadata = {
  metadataBase: new URL("https://hgl.ao"),

  applicationName: "Hospital Geral de Luanda",
  title: "Hospital Geral de Luanda",
  description: "Plataforma digital de gestão e agendamento de consultas médicas",

  // PWA Manifest
  manifest: "/manifest.json",

  formatDetection: {
    telephone: false,
  },

  // Apple Web App
  appleWebApp: {
    capable: true,
    statusBarStyle: "default",
    title: "HGL",
  },

  // Ícones
  icons: {
    icon: "/favicon-for-app/favicon.ico",      // favicon clássico
    shortcut: "/favicon-for-app/favicon.ico",  // ícone de atalho
    apple: [
      { url: "/favicon-for-app/apple-icon.png", sizes: "180x180" },
      { url: "/favicon-for-app/apple-icon-maskable.png", sizes: "180x180" },
    ],
    other: [
      {
        rel: "mask-icon",
        url: "/favicon-for-app/icon0.svg",
      },
    ],
  },

  // OpenGraph (compartilhamento redes sociais)
  openGraph: {
    type: "website",
    title: "Hospital Geral de Luanda",
    description: "Plataforma digital de gestão e agendamento de consultas médicas",
    siteName: "Hospital Geral de Luanda",
    url: "https://hgl.ao",
    images: [
      {
        url: "/favicon-for-app/icon1.png",
        width: 512,
        height: 512,
        alt: "Hospital Geral de Luanda",
      },
    ],
  },

  // Twitter Card
  twitter: {
    card: "summary_large_image",
    title: "Hospital Geral de Luanda",
    description: "Plataforma digital de gestão e agendamento de consultas médicas",
    images: ["/favicon-for-app/icon1.png"],
  },
};

export const inter = Inter ({ subsets: ["latin"] });

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-br">
      <body className={`${inter.className} antialiased`}>{children}</body>
    </html>
  );
}
