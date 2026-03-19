import type { Metadata } from "next";
import { BottomNavigation } from "@/features/appointaments/components/layout/Bottom";
import { AppSidebar } from "@/features/appointaments/components/layout/Sidebar";
import {
  SidebarProvider,
  SidebarTrigger,
} from "@/shared/components/ui/sidebar";
import { Inter } from "next/font/google";
import "../globals.css";

export const metadata: Metadata = {
  title: "Hospital Geral de Luanda",
  description: "Agendamento de Consultas",
};

export const inter = Inter({ subsets: ["latin"] });

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="pt-br">
      <body className={`${inter.className} antialiased bg-slate-50`}>
       
        <SidebarProvider>
          <div className="flex h-screen w-full overflow-hidden">
            <div className="hidden md:block">
              <AppSidebar />
            </div>

            <div className="flex flex-col flex-1 overflow-hidden">
              <main className="flex-1 overflow-auto bg-slate-50">
                {children}
              </main>
            </div>
          </div>
        </SidebarProvider>

        <BottomNavigation />
      </body>
    </html>
  );
}


