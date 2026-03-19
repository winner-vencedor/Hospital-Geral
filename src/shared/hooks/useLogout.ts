
"use client";
import Cookies from "js-cookie";
import { useRouter } from "next/navigation";

type LogoutUse = {
  logout: () => void;
};

export function useLogout(): LogoutUse {
  const router = useRouter();

  const logout = () => {
    Cookies.remove("session");
    router.push("/login");
  };

  return { logout };
}