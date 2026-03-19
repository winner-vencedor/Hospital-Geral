
export type Role = "admin" | "balcao" | "user";

export type AuthUser = {
  id: string;
  name: string;
  email: string;
  role: Role;
};

// Separado — só para uso interno dos mocks
export type MockUser = AuthUser & {
  password: string;
};

export type LoginFormValues = {
  email: string;
  password: string;
};

export type RegisterFormValues = {
  name: string;
  email: string;
  password: string;
};