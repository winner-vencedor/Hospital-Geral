


"use client";

import Lottie from "lottie-react";
import ecgAnimation from "@/assets/Teal Healthy Heart.json";

export default function Loading() {
  return (
    <div className="flex flex-col items-center justify-center h-screen bg-slate-50">
      
      <div className="w-80 ">
        <Lottie
          animationData={ecgAnimation}
          loop
        />
      </div>

    
    </div>
  );
}