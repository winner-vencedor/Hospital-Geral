import { useState, useRef, useEffect, KeyboardEvent } from "react";
import { useRouter } from "next/navigation";

export function useVerifyCode() {
  const [otp, setOtp] = useState<string[]>(new Array(4).fill(""));
  const [isVerifying, setIsVerifying] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [resendTimer, setResendTimer] = useState(0);
  const inputRefs = useRef<(HTMLInputElement | null)[]>([]);
  const router = useRouter();

  const isComplete = otp.every((d) => d !== "");

  const handleChange = (element: HTMLInputElement, index: number) => {
    const value = element.value;
    if (value !== "" && !/^\d$/.test(value)) return;
    const newOtp = [...otp];
    newOtp[index] = value;
    setOtp(newOtp);
    if (value !== "" && index < 3) inputRefs.current[index + 1]?.focus();
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLInputElement>, index: number) => {
    if (e.key === "Backspace" && !otp[index] && index > 0)
      inputRefs.current[index - 1]?.focus();
    if (e.key === "Enter" && index === otp.length - 1 && isComplete)
      submitCode();
  };

  useEffect(() => {
    inputRefs.current[0]?.focus();
  }, []);

  useEffect(() => {
    if (resendTimer > 0) {
      const id = setTimeout(() => setResendTimer(resendTimer - 1), 1000);
      return () => clearTimeout(id);
    }
  }, [resendTimer]);

  const submitCode = () => {
    if (!isComplete) return;
    setIsVerifying(true);
    setTimeout(() => {
      setIsVerifying(false);
      setIsSuccess(true);
    }, 1000);
  };

  const handleResend = () => {
    if (resendTimer > 0) return;
    setResendTimer(30);
  };

  const handleCloseModal = () => {
    setIsSuccess(false);
    router.push("/home"); // 
  };

  return {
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
  };
}