import { Outlet } from "react-router";

import { useDocumentTitle, useScrollToTop } from "@/hooks";
import { AdminHeader } from "./AdminHeader";
import { AdminSidebar } from "./AdminSidebar";

export const AdminLayout = () => {
  useDocumentTitle();
  useScrollToTop();

  return (
    <div className="flex min-h-screen bg-canvas">
      <AdminSidebar />
      <div className="flex min-w-0 flex-1 flex-col">
        <AdminHeader />
        <main className="flex-1 px-4 py-5 md:px-8 md:py-8 xl:px-12 xl:py-10">
          <Outlet />
        </main>
      </div>
    </div>
  );
};
