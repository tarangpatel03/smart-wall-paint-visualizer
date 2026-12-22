export type UserRole = "user" | "admin";

export interface User {
  name: string;
  email: string;
  passwordHash: string;
  role: UserRole;
}
