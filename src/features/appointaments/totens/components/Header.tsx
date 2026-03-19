import Image from "next/image"
import Geral from "../../../../../public/Icons/Geral.png"
export function HeaderTotens(){
    return(
           <header className="flex items-center justify-between px-8 py-4">
        <div className="flex items-center gap-3">
          <Image src={Geral} alt="" className="w-9 h-9"/>
          <h1 className="font-bold">Hospital Geral de <span className="text-emerald-500">Luanda</span></h1>
        </div>
        <div className="text-right">
          <p className="text-gray.900 text-xl font-bold">
            {new Date().toLocaleDateString("pt-AO", { weekday: "long", day: "numeric", month: "long" })}
          </p>
          <p className="text-gray-900 font-mono text-sm font-bold">
            {new Date().toLocaleTimeString("pt-AO", { hour: "2-digit", minute: "2-digit" })}
          </p>
        </div>
      </header>
    )
}