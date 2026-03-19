
// import { MOCK_USERS } from "@/shared/constants/mock-user";


// export function mockLogin(email: string, password: string) {
//   const user = MOCK_USERS.find(
//     (u) => u.email === email && u.password === password
//   );
//   return user || null;
// }

// src/shared/lib/auth.ts
import { MOCK_USERS } from "@/shared/constants/mock-user";
import { MockUser } from "@/shared/types";

export function mockLogin(email: string, password: string) {
  // Verifica nos utilizadores mockados
  const mockUser = MOCK_USERS.find(
    (u) => u.email === email && u.password === password
  );
  if (mockUser) return mockUser;

  // Verifica nos utilizadores registados dinamicamente
  const stored = localStorage.getItem("registered_users");
  if (!stored) return null;

  const registeredUsers: MockUser[] = JSON.parse(stored);
  const registeredUser = registeredUsers.find(
    (u) => u.email === email && u.password === password
  );

  return registeredUser || null;
}