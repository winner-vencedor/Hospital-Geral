import Link from "next/link";
import {
  Phone,
  Mail,
  MapPin,
  LucideFacebook,
  LucideInstagram,
} from "lucide-react"; 

export const Footer = () => {
  return (
    <footer id="contactos" className="bg-emerald-800 text-white pt-20 pb-6">
      <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-4 gap-8">
        
        <div className="space-y-4">
          <h2 className="text-xl font-bold border-l-4 border-blue-500 pl-3 cursor-pointer">
            HOSPITAL GERAL <br /> DE LUANDA
          </h2>
          <p className="text-sm text-slate-50 cursor-pointer">
            Prestação de cuidados de saúde de referência para todos os
            angolanos, aliando tecnologia e humanismo.
          </p>
        </div>

        <div>
          <h3 className="text-lg font-semibold mb-4 cursor-pointer">
            Serviços Online
          </h3>
          <ul className="space-y-2 text-sm text-slate-400">
            <li>
              <Link href="/agendar" className="hover:text-blue-400 transition ">
                Marcar Consulta
              </Link>
            </li>
            <li>
              <Link href="/exames" className="hover:text-blue-400 transition">
                Resultados de Exames
              </Link>
            </li>
            <li>
              <Link
                href="/especialidades"
                className="hover:text-white transition"
              >
                Especialidades
              </Link>
            </li>
            <li>
              <Link
                href="/corpo-clinico"
                className="hover:text-blue-400 transition"
              >
                Corpo Clínico
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h3 className="text-lg font-semibold mb-4 cursor-pointer">
            Contactos
          </h3>
          <ul className="space-y-3 text-sm text-slate-400 cursor-pointer">
            <li className="flex items-center gap-2">
              <MapPin size={18} className="text-white cursor-pointer" />
              Rua Principal do Camama, Luanda
            </li>
            <li className="flex items-center gap-2">
              <Phone size={18} className="text-white cursor-pointer" />
              +244 923 000 000
            </li>
            <li className="flex items-center gap-2">
              <Mail size={18} className="text-white" />
              apoio@hgl.gov.ao
            </li>
          </ul>
        </div>

        <div>
          <h3 className="text-lg font-semibold mb-4 cursor-pointer">
            Emergência
          </h3>
          <div className="bg-red-600/10 border border-white p-3 rounded-lg mb-4 text-center cursor-pointer">
            <p className="text-white font-bold text-sm cursor-pointer">
              BANCO DE URGÊNCIA 24H
            </p>
          </div>
          <div className="flex gap-4">
            <Link
              href="https://www.facebook.com/hospitalgeraldeluanda/"
              className="p-2 bg-slate-100  rounded-full text-gray-800 hover:bg-emerald-800 transition cursor-pointer"
            >
              <LucideFacebook size={30} />
            </Link>
            <Link
              href="#"
              className="p-2 bg-slate-100 rounded-full text-gray-800 hover:bg-emerald-800 transition cursor-pointer"
            >
              <LucideInstagram size={30} />
            </Link>
          </div>
        </div>
      </div>

      <div className="border-t border-slate-800 mt-12 pt-6 text-center text-xs text-slate-50 ate-500 cursor-pointer">
        <p>
          © {new Date().getFullYear()} Hospital Geral de Luanda. Todos os
          direitos reservados.
        </p>
        <div className="flex justify-center gap-4 mt-2 font-light">
          <Link href="/privacidade" className="hover:underline">
            Política de Privacidade
          </Link>
          <span>|</span>
          <Link href="/termos" className="hover:underline cursor-pointer">
            Termos de Utilização
          </Link>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
