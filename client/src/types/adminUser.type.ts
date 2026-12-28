// How a role is shown on the page.
export type AdminUserRole = "Admin" | "User";

export type AdminUserRoleFilter = AdminUserRole | "All roles";

export interface AdminUserFilters {
  query: string;
  role: AdminUserRoleFilter;
}
