// src/shared/constants/mock-user.ts
import { ROLES } from "@/features/auth/constants/auth.constants";
import { MockUser } from "@/shared/types";

export const MOCK_USERS: MockUser[] = [
  { id: "1", name: "Admin User", email: "admin@gmail.com", password: "admin123", role: ROLES.ADMIN },
  { id: "2", name: "Balcao User", email: "balcao@gmail.com", password: "balcao123", role: ROLES.BALCAO },
  { id: "3", name: "User Normal", email: "winner@gmail.com", password: "winner..", role: ROLES.USER },
];