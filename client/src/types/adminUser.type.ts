export type AdminUserRole = "Admin" | "User";

export interface AdminUser {
  id: number;
  name: string;
  email: string;
  role: AdminUserRole;
  joined: string;
  projects: number;
}

export type AdminUserRoleFilter = AdminUserRole | "All roles";

export interface AdminUserFilters {
  query: string;
  role: AdminUserRoleFilter;
}
