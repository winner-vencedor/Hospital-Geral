"use client";
import { Roboto } from "next/font/google";
import { useSession } from "@/shared/hooks/useSession";
import { Button } from "@/shared/components/ui/button";
import { BellDot } from "lucide-react";
const roboto = Roboto({ subsets: ["latin"] });

export default function MobileNav() {
  const { user } = useSession();
  const initials = user?.email ? user.email.slice(0, 2).toUpperCase() : "HG";

  return (
    <div className=" w-full h-screen flex justify-between p-4 fixed top-0 z-50 md:hidden  ">
      <div className="p-4">
        <div className="flex gap-3">
          <div className="w-10 h-10 flex justify-center items-center rounded-2xl bg-amber-200">
            <div>
              <p>{initials}</p>
            </div>
          </div>
          <div className="flex flex-col gap-0.5 items-start">
        <h3>{user?.name}</h3>
        <p className="text-sm text-gray-500">{user?.email}</p>
          </div>
          
        </div>
      </div>

      <div>
        
          <BellDot />
      
      </div>
    </div>
  );
}




