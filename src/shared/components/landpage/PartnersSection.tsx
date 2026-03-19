
import {partners} from "../array"
export default function PartnersSection() {

  const repeatCount = 20 
  const repeatedPartners = Array.from({ length: repeatCount }).flatMap(() => partners)
  return (
    <section className="bg-emerald-100 py-8 overflow-hidden">
    

      <div className="relative w-full overflow-hidden">
        
    
        <div className="flex animate-marquee gap-16 w-max">
          {repeatedPartners.map((logo, index) => (
            <img
              key={index}
              src={logo.logo.src}
              alt="Parceiro"
              className="h-15 w-25 object-contain  transition duration-300"
            />
          ))}
        </div>
      </div>
    </section>
  )
}
