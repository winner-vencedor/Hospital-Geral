
"use client";

import Image from "next/image";
import Link from "next/link";
import { SocialSign } from "./SocialSign";
import { User, MailIcon, Lock, Phone } from "lucide-react";
import { Inter } from "next/font/google";
import enter from "../../../../public/Icons/Enter OTP-bro.svg";
import { useRegisterForm } from "../hooks/useRegisterForm";

const inter = Inter({ subsets: ["latin"] });

const inputClass = (hasError: boolean) =>
  `w-full pl-12 pr-4 py-3.5 bg-gray-50 border rounded-2xl text-gray-700 outline-none transition-all ${
    hasError
      ? "border-red-300 ring-2 ring-red-400"
      : "border-gray-100 focus:ring-2 focus:ring-emerald-500"
  }`;

export function RegisterForm() {
  const { register, handleSubmit, formState, onSubmit } = useRegisterForm();
  const { errors, isSubmitting, isValid } = formState;

  return (
    <div className={`min-h-screen bg-emerald-50 flex items-center justify-center lg:p-6 ${inter.className}`}>
      <div className="
        w-full max-w-5xl
        bg-emerald-50/50 lg:bg-white
        shadow-2xl lg:rounded-[32px]
        overflow-hidden
        grid grid-cols-1 lg:grid-cols-2
        min-h-screen lg:min-h-0
      ">


        <div className="flex bg-emerald-100 lg:bg-emerald-50/50 items-center justify-center p-8 lg:p-12 h-[50vh] lg:h-auto">
          <div className="relative w-full h-full lg:h-100">
            <Image
              src={enter}
              alt="Ilustração de Cadastro"
              fill
              className="object-contain"
              priority
            />
          </div>
        </div>

    
        <div className="
          relative flex flex-col bg-white
          -mt-12 lg:mt-0
          rounded-t-[40px] lg:rounded-none
          p-8 sm:p-12 z-10
        ">
          <div className="mb-6 mt-2">
            <h2 className="text-3xl font-bold text-emerald-800 text-center lg:text-left">
              Criar Conta
            </h2>
            <p className="text-gray-400 mt-2 text-center lg:text-left text-sm">
              Por favor, registre-se para continuar.
            </p>
          </div>

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">

            {errors.root && (
              <p className="text-sm text-red-500 text-center bg-red-50 py-2 rounded-xl">
                {errors.root.message}
              </p>
            )}

            <div className="space-y-1">
              <div className="relative">
                <User className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input
                  {...register("username")}
                  type="text"
                  placeholder="Nome de usuário"
                  className={inputClass(!!errors.username)}
                />
              </div>
              {errors.username && (
                <span className="text-xs text-red-500 pl-2">{errors.username.message}</span>
              )}
            </div>

            {/* Email */}
            <div className="space-y-1">
              <div className="relative">
                <MailIcon className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input
                  {...register("email")}
                  type="email"
                  placeholder="E-mail"
                  className={inputClass(!!errors.email)}
                />
              </div>
              {errors.email && (
                <span className="text-xs text-red-500 pl-2">{errors.email.message}</span>
              )}
            </div>

            <div className="space-y-1">
              <div className="relative">
                <Phone className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input
                  {...register("phone")}
                  type="tel"
                  placeholder="Número de celular"
                  className={inputClass(!!errors.phone)}
                />
              </div>
              {errors.phone && (
                <span className="text-xs text-red-500 pl-2">{errors.phone.message}</span>
              )}
            </div>

           
            <div className="space-y-1">
              <div className="relative">
                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input
                  {...register("password")}
                  type="password"
                  placeholder="Senha"
                  className={inputClass(!!errors.password)}
                />
              </div>
              {errors.password && (
                <span className="text-xs text-red-500 pl-2">{errors.password.message}</span>
              )}
            </div>

            <div className="space-y-1">
              <div className="relative">
                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input
                  {...register("confirmPassword")}
                  type="password"
                  placeholder="Confirmar senha"
                  className={inputClass(!!errors.confirmPassword)}
                />
              </div>
              {errors.confirmPassword && (
                <span className="text-xs text-red-500 pl-2">{errors.confirmPassword.message}</span>
              )}
            </div>

            
            <div className="flex flex-col gap-1 px-2 py-1">
              <div className="flex items-center gap-2">
                <input
                  {...register("terms")}
                  type="checkbox"
                  id="terms"
                  className="w-4 h-4 accent-emerald-600 rounded border-gray-300"
                />
                <label htmlFor="terms" className="text-xs text-gray-500">
                  Eu aceito as{" "}
                  <span className="text-emerald-600 font-medium underline">
                    políticas e termos
                  </span>
                </label>
              </div>
              {errors.terms && (
                <span className="text-xs text-red-500 pl-1">{errors.terms.message}</span>
              )}
            </div>

            <button
              type="submit"
              disabled={!isValid || isSubmitting}
              className={`w-full font-bold py-4 rounded-full shadow-lg transition-all active:scale-95 mt-2
                ${isValid && !isSubmitting
                  ? "bg-emerald-600 lg:bg-emerald-500 text-white hover:opacity-90"
                  : "bg-gray-300 text-gray-500 cursor-not-allowed"
                }`}
            >
              {isSubmitting ? "Cadastrando..." : "Cadastrar"}
            </button>
          </form>

         
          <div className="mt-8">
            <div className="relative flex flex-col items-center">
              <div className="w-full flex items-center mb-6">
                <div className="grow border-t border-gray-100"></div>
                <span className="shrink mx-4 text-gray-400 text-[10px] uppercase tracking-widest">
                  Ou cadastre-se com
                </span>
                <div className="grow border-t border-gray-100"></div>
              </div>
              <SocialSign />
            </div>
          </div>

          <div className="mt-6 text-center text-sm pb-4">
            <Link href="/login" className="text-gray-500">
              Já possui uma conta?{" "}
              <span className="text-emerald-600 font-bold hover:underline">Faça login</span>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}