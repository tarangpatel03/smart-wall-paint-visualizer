import { Search } from "lucide-react";

import {
  AdminPageHeader,
  Button,
  EmptyState,
  Skeleton,
  SkeletonGroup,
} from "@/components/ui";
import { ADMIN_USERS_TOTAL } from "@/constants";
import { useAdminUsers } from "@/hooks";
import { UsersTable, UsersToolbar } from "./components";

const AdminUsers = () => {
  const { isLoading, filters, visibleUsers, updateFilters, clearFilters } =
    useAdminUsers();

  return (
    <div className="flex flex-col gap-6">
      <AdminPageHeader
        title="Users"
        description="Everyone who has an account."
      />
      <UsersToolbar filters={filters} onChange={updateFilters} />
      {isLoading ? (
        <SkeletonGroup
          label="Loading users"
          count={6}
          className="flex flex-col gap-3"
        >
          <Skeleton rounded="lg" className="h-16" />
        </SkeletonGroup>
      ) : visibleUsers.length === 0 ? (
        <EmptyState
          icon={Search}
          family="sky"
          title="No users match"
          description="Try a different name or email, or show everyone."
        >
          <Button variant="outline" onClick={clearFilters}>
            Show all users
          </Button>
        </EmptyState>
      ) : (
        <>
          <UsersTable users={visibleUsers} />
          <p aria-live="polite" className="text-body-sm text-ink-muted">
            Showing {visibleUsers.length} of {ADMIN_USERS_TOTAL} users
          </p>
        </>
      )}
    </div>
  );
};

export default AdminUsers;
