
"use client";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "next/navigation";
import  Cookies from "js-cookie";
import { loginSchema, LoginData } from "@/features/auth/schemas/login.schema";
import { AUTH_ROUTES, AUTH_ERRORS, ROLES } from "@/features/auth/constants/auth.constants";
import { mockLogin } from "@/shared/lib/auth";

export function userLoginForm() {
  const router = useRouter();

  const { register, handleSubmit, formState, setError } = useForm<LoginData>({
    resolver: zodResolver(loginSchema),
    defaultValues: { email: "", password: "" },
  });

  const onSubmit = (data: LoginData) => {
    const user = mockLogin(data.email, data.password);

    if (!user) {
      setError("root", { message: AUTH_ERRORS.INVALID_CREDENTIALS });
      return;
    }

    Cookies.set("session", JSON.stringify(user), { expires: 1 });

    if (user.role === ROLES.ADMIN) {
      router.push(AUTH_ROUTES.DASHBOARD_ADMIN);
    } else if (user.role === ROLES.BALCAO) {
      router.push(AUTH_ROUTES.DASHBOARD_BALCAO);
    } else {
      router.push(AUTH_ROUTES.DASHBOARD_USER);
    }
  };

  return { register, handleSubmit, formState, onSubmit };
}