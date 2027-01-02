import { SearchX } from "lucide-react";

import { useAuth } from "@/api";
import { ButtonLink, EmptyState } from "@/components/ui";
import { ROUTE_PATHS } from "@/constants";

const NotFound = () => {
  const { user } = useAuth();

  return (
    <div className="page-container pt-6 pb-16 md:pt-8 md:pb-[72px]">
      <EmptyState
        icon={SearchX}
        family="butter"
        title="Page not found"
        description="This address does not match any page. Check the link, or head back."
      >
        <ButtonLink to={user ? ROUTE_PATHS.dashboard : ROUTE_PATHS.landing}>
          {user ? "Go to dashboard" : "Back to home"}
        </ButtonLink>
      </EmptyState>
    </div>
  );
};

export default NotFound;
