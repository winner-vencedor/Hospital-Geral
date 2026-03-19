"use client";

import { MoveLeftIcon, RefreshCw, ShieldCheck, LucideMails } from "lucide-react";
import { useVerifyCode } from "@/features/auth/hooks/Useverifycode ";
import { SuccessModal } from "@/features/auth/components/SuccessModal";

export default function VerifyCode({ email }: { email: string }) {
  const {
    otp,
    isVerifying,
    isComplete,
    isSuccess,
    resendTimer,
    inputRefs,
    handleChange,
    handleKeyDown,
    submitCode,
    handleResend,
    handleCloseModal,
    router,
  } = useVerifyCode();

  return (
    <>
      <SuccessModal isOpen={isSuccess} onClose={handleCloseModal} />

         <div className="min-h-dvh bg-slate-200 flex items-start sm:items-center justify-center relative overflow-hidden">

        {/* Back button */}
        <button
          className="absolute top-4 left-4 z-30 flex items-center justify-center w-10 h-10 bg-white border border-gray-200 rounded-full shadow-sm hover:bg-gray-50 active:scale-95 transition-all"
          aria-label="Voltar"
          onClick={() => router.back()}
        >
          <MoveLeftIcon size={18} className="text-emerald-600" />
        </button>

        {/* Card */}
        <div className="relative z-10 w-full sm:max-w-md min-h-dvh sm:min-h-0 flex flex-col items-center px-6 pt-20 pb-10 sm:px-10 sm:py-14">

          {/* Icon */}
          <div className="flex items-center justify-center mb-7 p-5 shrink-0">
            <LucideMails size={50} className="text-emerald-600" />
          </div>

          {/* Heading */}
          <h1 className="text-2xl sm:text-3xl font-extrabold text-gray-500 text-center tracking-tight leading-tight mb-2">
            Verificar código
          </h1>

          {/* Subtitle */}
          <p className="text-sm text-gray-500 text-center leading-relaxed mb-9">
            Digite o código enviado para o seu e‑mail
            <span className="block mt-1 font-semibold text-emerald-600 italic">
              {email}
            </span>
          </p>

          {/* OTP Inputs */}
          <div className="flex gap-3 mb-9">
            {otp.map((data, index) => (
              <input
                key={index}
                type="text"
                inputMode="numeric"
                maxLength={1}
                placeholder="·"
                ref={(el) => { inputRefs.current[index] = el; }}
                value={data}
                onChange={(e) => handleChange(e.target, index)}
                onKeyDown={(e) => handleKeyDown(e, index)}
                aria-label={`Dígito ${index + 1}`}
                className={`
                  w-14 h-16 sm:w-16 sm:h-18
                  border-2 rounded-xl
                  text-center text-2xl font-bold
                  outline-none caret-emerald-500
                  transition-all duration-150
                  placeholder:text-gray-300
                  ${data
                    ? "border-emerald-400 bg-emerald-50 text-emerald-900"
                    : "border-gray-200 bg-gray-50 text-gray-700 focus:border-emerald-500 focus:bg-white focus:shadow-[0_0_0_3px_rgba(16,185,129,0.15)] focus:-translate-y-0.5"
                  }
                `}
              />
            ))}
          </div>



      
          <div className="flex items-center gap-2 mb-7">
            <span className="text-xs text-gray-500">Não recebeu?</span>
            <button
              onClick={handleResend}
              disabled={resendTimer > 0}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-600 underline underline-offset-2 disabled:text-gray-400 disabled:no-underline disabled:cursor-not-allowed hover:text-emerald-700 transition-colors"
            >
              {resendTimer > 0 ? (
                <>{resendTimer}s para reenviar</>
              ) : (
                <><RefreshCw size={12} />Reenviar código</>
              )}
            </button>
          </div>

     
          <button
            disabled={!isComplete || isVerifying}
            onClick={submitCode}
            className={`
              w-full py-4 rounded-xl
              flex items-center justify-center gap-2
              text-base font-bold tracking-wide
              transition-all duration-200 active:scale-[.97]
              ${isComplete && !isVerifying
                ? "bg-linear-to-br from-emerald-400 to-emerald-700 text-white shadow-lg shadow-emerald-400/30 hover:from-emerald-500 hover:to-emerald-800"
                : "bg-gray-100 text-gray-400 cursor-not-allowed shadow-none"
              }
            `}
          >
            {isVerifying ? (
              <>
                <span className="w-4 h-4 rounded-full border-2 border-white/30 border-t-white animate-spin" />
                Verificando...
              </>
            ) : (
              <>
               
                Verificar
              </>
            )}
          </button>

        </div>
      </div>
    </>
  );
}