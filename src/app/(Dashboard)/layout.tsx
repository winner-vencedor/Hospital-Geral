
"use client"; // 
import{Toaster} from "sonner";
import { Inter } from "next/font/google";
import "../globals.css";
import { useState, useEffect } from "react";
import { useRouter, usePathname } from "next/navigation"; 
import Loading from "@/features/auth/components/loading";

export const inter = Inter({ subsets: ["latin"] });

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const router = useRouter();
  const pathname = usePathname();
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    setLoading(true);
    const timer = setTimeout(() => {
      setLoading(false);
    }, 2000); 


    return () => clearTimeout(timer);
  }, [pathname]);


  useEffect(() => {
    setLoading(false);
  }, []);

  return (
    <html lang="pt-br">
      <body className={`${inter.className} antialiased`}>
        {loading && <Loading />}
        {children}
      </body>
    </html>
  );
}