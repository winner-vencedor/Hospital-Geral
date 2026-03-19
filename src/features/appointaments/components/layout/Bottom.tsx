
"use client";

import { useRouter, usePathname } from "next/navigation";
import { ButtomnavItems } from "@/shared/components/array";
import { cn } from "@/shared/lib/utils";


export function BottomNavigation() {
  const router = useRouter();
  const pathname = usePathname();

  const activeTab =
    ButtomnavItems.find((item) => item.href === pathname)?.id || "inicio";

  return (
    <>
      <div className="h-18 block md:hidden" />

      <nav
        className="fixed bottom-0 left-0 right-0 z-50 md:hidden bg-slate-50 border-t-2 border-gray-200 backdrop-blur-sm"
        style={{ paddingBottom: "env(safe-area-inset-bottom)" }}
      >
        <div className="flex items-center justify-around px-2 py-1 max-w-md mx-auto mb-6">
          {ButtomnavItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;

            return (
              <button
                key={item.id}
                onClick={() => router.push(item.href)}
                className="flex flex-col items-center justify-center gap-0.5 py-1 px-2 focus:outline-none select-none active:opacity-70 transition-opacity"
              >
                <div
                  className={cn(
                    "flex items-center justify-center rounded-full transition-all duration-200 px-4 py-1.25",
                    isActive ? "font-bold" : "bg-transparent px-2"
                  )}
                >
                  <Icon
                    size={25}
                    strokeWidth={isActive ? 2.2 : 1.8}
                    className={cn(
                      "transition-colors duration-200 font-semibold",
                      isActive ? "text-emerald-500" : "text-gray-400"
                    )}
                  />
                </div>

                <span
                  className={cn(
                    "text-[15px] leading-tight tracking-wide transition-colors duration-200",
                    isActive ? "font-semibold text-emerald-500" : "font-normal text-[#8696A0]"
                  )}
                >
                  {item.label}
                </span>
              </button>
            );
          })}
        </div>
      </nav>
    </>
  );
}