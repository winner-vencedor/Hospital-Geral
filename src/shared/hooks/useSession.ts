"use client";
import { useEffect, useState } from "react";
import Cookies from "js-cookie";
import { AuthUser } from "@/shared/types";

export function useSession() {
  const [user, setUser] = useState<AuthUser | null>(null);

  useEffect(() => {
    const session = Cookies.get("session");
    if (session) setUser(JSON.parse(session) as AuthUser);
  }, []);

  return { user };
}