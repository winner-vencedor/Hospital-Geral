// Import global styles and fonts
import './globals.css'
import Image from "next/image"
import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { Inter, Roboto } from 'next/font/google'
import type { Metadata } from 'next'

const inter = Inter({ subsets: ['latin'] })

const roboto = Roboto({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: '404 - Página não Encontrada',
  description: 'A página não foi encontrada',
}

export default function GlobalNotFound() {
  return (
    <html lang="pt-br" className={`${roboto.className} h-full `} >

      <body className='bg-linear-to-b from-white to-emerald-100
   min-h-screen flex flex-col '>

        <header className='flex items-center p-5 gap-2 '>
          <Image src={"/Icons/Geral.svg"} width={60} height={60} alt='Logo do Hospital' />
          <h1 className='text-xl font-bold text-emerald-800'>Hospital Geral de Luanda</h1>
        </header>


        <main className='grow flex flex-col items-center justify-center p-10 text-center gap-2'>
          <div className="max-w-md ">
            <Image
              src={"/Icons/error.svg"}
              width={400}
              height={300}
              alt='Página não encontrada'
              className="mx-auto mb-2 opacity-80 "
            />
            <h2 className="text-3xl font-bold text-gray-900 mb-1">Esta Página não Existe!</h2>
            <p className="text-gray-600">A página que você procura não foi encontrada ou está em manutenção.</p>

          </div>
          <a href="/" className='group flex items-center gap-2 text-gray-700 font-bold hover:text-emerald-500 transition-all  rounded-2xl'>
            <span>Voltar a página Inicial</span>
            <ArrowRight className="group-hover:translate-x-1 transition-transform" size={20} />
          </a>
        </main>


      </body>
    </html>)
}
