import type { UserRole } from "@shared";

export interface User {
  name: string;
  email: string;
  passwordHash: string;
  role: UserRole;
}
