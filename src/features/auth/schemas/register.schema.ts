// register.schema.ts
import { z } from "zod"

export const registerSchema = z.object({
  username: z
    .string()
    .min(3, "Nome de usuário deve ter pelo menos 3 caracteres")
    .max(20, "Nome de usuário deve ter no máximo 20 caracteres"),

  email: z
    .string()
    .email("E-mail inválido"),

  phone: z
    .string()
    .min(9, "Número inválido")
    .max(9, "Número inválido")
    .regex(   /^(\+244|244|0)?9[1-9]\d{7}$/, "Formato inválido"),

  password: z
    .string()
    .min(8, "Senha deve ter pelo menos 8 caracteres")
    .regex(/[!@#$%^&*(),.?":{}|<>]/, "Senha deve conter pelo menos um caractere especial"),

  confirmPassword: z.string(),

  terms: z
    .boolean()
    .refine((val) => val === true, "Você deve aceitar os termos"),
})
.refine((data) => data.password === data.confirmPassword, {
  message: "As senhas não coincidem",
  path: ["confirmPassword"],
})

export type RegisterFormData = z.infer<typeof registerSchema>