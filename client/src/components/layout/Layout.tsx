import { Outlet } from "react-router";

import { AppHeader } from "./AppHeader";
import { Footer } from "./Footer";
import { PublicHeader } from "./PublicHeader";
import type { LayoutVariant } from "@/types";

export interface LayoutProps {
  variant: LayoutVariant;
}

export const Layout = ({ variant }: LayoutProps) => (
  <div className="flex min-h-screen flex-col">
    {variant === "app" ? <AppHeader /> : <PublicHeader />}
    <main className="flex-1">
      <Outlet />
    </main>
    <Footer />
  </div>
);
