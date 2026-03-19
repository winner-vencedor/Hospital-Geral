
export const ROLES = {
  ADMIN: "admin",
  BALCAO: "balcao",
  USER: "user",
} as const;

export const AUTH_ROUTES = {
  LOGIN: "/login",
  DASHBOARD_ADMIN: "/admin",
  DASHBOARD_BALCAO: "/checkin", 
  DASHBOARD_USER: "/home",
  APPOINTMENTS: "/Appointments",
  BOOK: "/Book",
  PROFILE: "/Profile",
};

export const AUTH_ERRORS = {
  INVALID_CREDENTIALS: "Email ou senha inválidos",
  UNAUTHORIZED: "Acesso não autorizado",
};