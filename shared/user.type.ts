export type UserRole = "user" | "admin";

// The user as the API sends it: never holds the password hash.
export interface PublicUser {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  favouriteColourIds: string[];
}
