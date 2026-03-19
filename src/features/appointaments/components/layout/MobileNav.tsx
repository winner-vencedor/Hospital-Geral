import {Roboto } from "next/font/google";
const roboto = Roboto({ subsets: ["latin"] });

export default function MobileNav() {
  return (
    <div className=" w-full flex items-center  justify-between p-4 fixed top-0  z-99 md:hidden  ">
    <div className="w-8 h-8 flex justify-center items-center rounded-2xl bg-amber-200">h</div>
    <div>...</div>
    </div>
  );
}