import { navItems } from "../array";
import Image from "next/image";
import Link from "next/link";
import { Button } from "@/shared/components/ui/button";
import { UserRound,AlignLeftIcon } from "lucide-react";

import {
  Sheet,
  SheetContent,
  SheetTrigger,
  SheetTitle,
} from "@/shared/components/ui/sheet";

export const Header = () => {
  return (
    <header className="flex items-center px-4 md:px-10 py-3 w-full justify-between sticky top-0 z-50 backdrop-blur-2xl bg-white/70 border-b border-gray-100">
      <div className="flex items-center gap-2">
        <Image
          src={"/Icons/Geral.png"}
          alt="Logo do Hospital"
          width={40}
          height={40}
        />
        <h1 className="antialiased text-base md:text-lg font-bold text-emerald-800">
          Hospital Geral de Luanda
        </h1>
      </div>

      <nav className="hidden lg:flex gap-6 items-center">
        {navItems.map((item) => (
          <Link
            key={item.name}
            href={item.href}
            className="flex items-center gap-1 font-bold text-gray-800 hover:text-emerald-600 transition-colors hover:border-b-2 border-emerald-500"
          >
            <item.icon className="w-4 h-4" />
            {item.name}
          </Link>
        ))}
      </nav>

      <div className="flex items-center gap-2">
        <div className="hidden md:flex gap-2">
          <Button
            variant="outline"
            className="rounded-3xl border-2 text-gray-900 hover:bg-emerald-500 hover:text-white cursor-pointer transition-all"
          >
            <Link href={"/login"} className="flex gap-1 items-center">
              <UserRound size={18} /> Login
            </Link>
          </Button>

          <Button className="bg-emerald-800 rounded-3xl hover:bg-emerald-500 cursor-pointer transition-all">
            <Link href={"/login"}>Agendar</Link>
          </Button>
        </div>

        <div className="lg:hidden">
          <Sheet>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon" className="text-emerald-800">
                <AlignLeftIcon className="w-15 h-15 " />
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-75 bg-white">
              <SheetTitle className="text-emerald-800 font-bold mb-10">
                Menu de Navegação
              </SheetTitle>
              <nav className="flex flex-col gap-6 mt-10">
                {navItems.map((item) => (
                  <Link
                    key={item.name}
                    href={item.href}
                    className="flex items-center gap-3 text-xl font-bold text-gray-800 hover:text-emerald-600 p-2"
                  >
                    <item.icon className="w-6 h-6 text-emerald-600" />
                    {item.name}
                  </Link>
                ))}

                <hr className="my-4" />

                <Button
                  asChild
                  className="w-full bg-emerald-800 rounded-xl py-6"
                >
                  <Link href={"/login"}>Agendar Agora</Link>
                </Button>
                <Button
                  asChild
                  variant="outline"
                  className="w-full border-emerald-800 text-emerald-800 rounded-xl py-6"
                >
                  <Link href={"/login"} className="flex gap-2">
                    <UserRound /> Entrar na Conta
                  </Link>
                </Button>
              </nav>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
};
