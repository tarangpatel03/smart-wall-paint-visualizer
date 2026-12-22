import { Navigate, Outlet, useLocation } from "react-router";

import { useAuth } from "@/api";
import { SpinnerIcon } from "@/components/ui/icons";
import { ROUTE_PATHS } from "@/constants";

export interface ProtectedRouteProps {
  adminOnly?: boolean;
}

export const ProtectedRoute = ({ adminOnly }: ProtectedRouteProps) => {
  const { user, isLoading } = useAuth();
  const location = useLocation();

  if (isLoading)
    return (
      <div
        role="status"
        aria-label="Loading"
        className="flex min-h-screen items-center justify-center text-brand-700"
      >
        <SpinnerIcon className="size-8" />
      </div>
    );
  if (!user)
    return (
      <Navigate
        to={ROUTE_PATHS.auth}
        replace
        state={{ from: location.pathname }}
      />
    );
  if (adminOnly && user.role !== "admin")
    return <Navigate to={ROUTE_PATHS.dashboard} replace />;
  return <Outlet />;
};
