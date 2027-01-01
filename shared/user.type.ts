export type UserRole = "user" | "admin";

// The user as the API sends it: never holds the password hash.
export interface PublicUser {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  favouriteColourIds: string[];
  favouritePatternIds: string[];
}

// One row of the admin user list.
export interface AdminUser {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  // ISO date of registration.
  createdAt: string;
  // Every project, also the ones never saved as a design.
  projectCount: number;
}
