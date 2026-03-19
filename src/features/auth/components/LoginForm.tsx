"use client";
import { useEffect } from "react";
import { Toaster, toast } from "sonner";
import Logo from "../../../../public/Icons/Doctors-bro (1).svg";
import { SocialSign } from "./SocialSign";
import Image from "next/image";
import Link from "next/link";
import { Lock, MailIcon } from "lucide-react";
import { userLoginForm } from "@/features/auth/hooks/userLoginForm";

export function LoginForm() {
  const { register, handleSubmit, formState, onSubmit } = userLoginForm();
  const { errors, isSubmitting } = formState;

  useEffect(() => {
    if (errors.root) toast.error(errors.root.message);
  }, [errors.root]);

  return (
    <div className="min-h-screen bg-linear-to-br from-emerald-50 to-emerald-100 flex items-center justify-center lg:px-4 lg:py-8">
      <Toaster richColors position="top-right" />
      <div className="w-full max-w-6xl bg-white shadow-2xl rounded-3xl overflow-hidden grid lg:grid-cols-2">
        <div className="flex items-center justify-center bg-emerald-50 p-10">
          <Image
            src={Logo}
            alt="Login Illustration"
            className="w-full max-w-md h-auto"
            priority
          />
        </div>

        <div className="relative flex flex-col bg-white -mt-12 lg:mt-0 rounded-t-[50px] lg:rounded-none justify-center p-8 sm:p-12 z-10">
          <div className="mb-3">
            <h2 className="text-3xl font-bold text-emerald-700 lg:text-left text-center">
              Bem-Vindo 
            </h2>
            <p className="text-gray-500 mt-2 lg:text-left text-center ">
              Hospital Geral de Luanda
            </p>
          </div>

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
            <div className="relative">
              <MailIcon className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input
                {...register("email")}
                type="email"
                placeholder="Email"
                className="w-full pl-12 pr-4 py-3 bg-gray-50 border border-gray-100 rounded-2xl text-gray-700 focus:ring-2 focus:ring-emerald-500 outline-none transition-all"
              />
              {errors.email && (
                <span className="text-xs text-red-500 pl-2">
                  {errors.email.message}
                </span>
              )}
            </div>

            <div className="relative">
              <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input
                {...register("password")}
                type="password"
                placeholder="Senha"
                className="w-full pl-12 pr-4 py-3 bg-gray-50 border border-gray-100 rounded-2xl text-gray-700 focus:ring-2 focus:ring-emerald-500 outline-none transition-all"
              />
              {errors.password && (
                <span className="text-xs text-red-500 pl-2">
                  {errors.password.message}
                </span>
              )}
            </div>

            <div className="flex justify-between items-center text-sm px-1">
              <label className="flex items-center gap-2 cursor-pointer text-gray-500">
                <input type="checkbox" className="accent-emerald-600" />
                Lembrar-me
              </label>
              <Link href="#" className="text-emerald-600 font-medium">
                Esqueceu a senha?
              </Link>
            </div>

            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full bg-emerald-900 text-white font-bold py-4 rounded-2xl hover:bg-emerald-600 transition-all shadow-lg active:scale-95 disabled:opacity-60 disabled:cursor-not-allowed"
            >
              {isSubmitting ? "Entrando..." : "ENTRAR"}
            </button>
          </form>

          <div className="mt-8 text-center text-sm">
            <span className="text-gray-500">Não tens uma conta?</span>{" "}
            <Link
              href="/register"
              className="text-emerald-600 hover:underline font-bold"
            >
              Criar conta
            </Link>
          </div>
          <div className="mb-4">
            <div className="relative flex flex-col py-3 items-center">
              <div className="w-full flex items-center mb-1">
                <div className="grow border-t border-gray-300"></div>
                <span className="shrink mx-4 text-gray-400 text-xs uppercase">
                  ou
                </span>
                <div className="grow border-t border-gray-300"></div>
              </div>
              <SocialSign />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
