import type { Metadata } from "next";
import { Header } from "@/shared/components/layout/Header";
import {Footer} from "@/shared/components/layout/Footer"
import { Inter,Roboto } from "next/font/google";
import "../globals.css";

export const metadata: Metadata = {
  title: "Hospital Geral de Luanda",
  description: "Agendamento de Consultas",
};

export const inter = Inter({ subsets: ["latin"] });
// export const roboto = Roboto({ subsets: ["latin"] });
export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-br">
      <body
        className={`${inter.className} antialiased`}
      >
          <Header />
        {children}
         <Footer/>
      </body>
    </html>
  );
}
