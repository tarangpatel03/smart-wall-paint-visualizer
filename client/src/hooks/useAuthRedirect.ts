import { useState } from "react";

import { useAuth } from "@/api";
import { ROUTE_PATHS } from "@/constants";

// Where to send someone who was already signed in when they opened the Auth page, else null.
// Signing in on the page never redirects here: the forms decide what comes next.
export const useAuthRedirect = () => {
  const { user, isLoading, isLoggingOut } = useAuth();
  const [wasSignedOut, setWasSignedOut] = useState(false);

  if (!isLoading && !user && !wasSignedOut) setWasSignedOut(true);

  // The Logout link opens this page before the server has answered.
  if (!user || wasSignedOut || isLoggingOut) return null;
  return user.role === "admin" ? ROUTE_PATHS.admin : ROUTE_PATHS.dashboard;
};
