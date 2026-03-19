"use client";

import { useEffect, useRef } from "react";
import Lottie, { LottieRefCurrentProps } from "lottie-react";
import Success from "@/assets/Success.json";
import { JetBrains_Mono } from "next/font/google";


interface SuccessModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const JetBrains = JetBrains_Mono({ subsets: ["latin"] });

export function SuccessModal({ isOpen, onClose }: SuccessModalProps) {
  const lottieRef = useRef<LottieRefCurrentProps>(null);


  useEffect(() => {
    if (!isOpen) return;
    lottieRef.current?.goToAndPlay(0, true);
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm px-6 animate-in fade-in duration-200"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-sm bg-slate-100/70 rounded-3xl shadow-2xl p-8 flex flex-col items-center text-center animate-in zoom-in-95 duration-200 overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="w-20 lg:w-40 drop-shadow-[0_0_20px_#00ff88]">
          <Lottie
            lottieRef={lottieRef}
            animationData={Success}
            loop={false}              
            onComplete={onClose}      
          />
        </div>
        <p className={`${JetBrains.className} antialiased text-xl`}>Sucesso!</p>
      </div>
    </div>
  );
}