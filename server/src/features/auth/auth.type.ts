import type { UserRole } from "../users/index.js";

export interface PublicUser {
  id: string;
  name: string;
  email: string;
  role: UserRole;
}
