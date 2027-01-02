import { Navigate, Outlet, useLocation } from "react-router";

import { useAuth } from "@/api";
import { PaintDropLoader } from "@/components/ui";
import { ROUTE_PATHS } from "@/constants";

export interface ProtectedRouteProps {
  adminOnly?: boolean;
}

export const ProtectedRoute = ({ adminOnly }: ProtectedRouteProps) => {
  const { user, isLoading } = useAuth();
  const location = useLocation();

  if (isLoading)
    return <PaintDropLoader label="Loading…" className="min-h-screen" />;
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
