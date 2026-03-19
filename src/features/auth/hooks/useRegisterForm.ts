
"use client";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { registerSchema, RegisterFormData } from "../schemas/register.schema";
import { useRouter } from "next/navigation";
import { ROLES } from "@/features/auth/constants/auth.constants";
import { MockUser } from "@/shared/types";

export function useRegisterForm() {
  const router = useRouter();

  const { register, handleSubmit, watch, setError, formState } =
    useForm<RegisterFormData>({
      resolver: zodResolver(registerSchema),
      mode: "onChange",
      defaultValues: {
        username: "",
        email: "",
        phone: "",
        password: "",
        confirmPassword: "",
        terms: false,
      },
    });

  const onSubmit = async (data: RegisterFormData) => {
    try {
      // Busca utilizadores já registados
      const stored = localStorage.getItem("registered_users");
      const users: MockUser[] = stored ? JSON.parse(stored) : [];

      // Verifica se email já existe
      const emailExists = users.some((u) => u.email === data.email);
      if (emailExists) {
        setError("email", { message: "Este email já está registado." });
        return;
      }

      // Cria novo utilizador
      const newUser: MockUser = {
        id: crypto.randomUUID(),
        name: data.username,
        email: data.email,
        password: data.password,
        role: ROLES.USER, // por defeito USER
      };

      // Guarda no localStorage
      localStorage.setItem(
        "registered_users",
        JSON.stringify([...users, newUser])
      );

      router.push(`/verify-code?email=${encodeURIComponent(data.email)}`);
    } catch {
      setError("root", { message: "Erro ao criar conta. Tente novamente." });
    }
  };

  return {
    register,
    handleSubmit,
    watch,
    formState,
    onSubmit,
  };
}