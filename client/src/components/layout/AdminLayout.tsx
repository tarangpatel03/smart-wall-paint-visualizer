import { Outlet } from 'react-router'

import { AdminHeader } from '@/components/layout/AdminHeader'
import { AdminSidebar } from '@/components/layout/AdminSidebar'

export const AdminLayout = () => (
  <div className="flex min-h-screen bg-canvas">
    <AdminSidebar />
    <div className="flex min-w-0 flex-1 flex-col">
      <AdminHeader />
      <main className="flex-1 px-4 py-5 md:px-8 md:py-8 xl:px-12 xl:py-10">
        <Outlet />
      </main>
    </div>
  </div>
)
