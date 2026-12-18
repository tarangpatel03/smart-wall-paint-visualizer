import { Outlet } from 'react-router'

import { AppHeader } from '@/components/layout/AppHeader'
import { Footer } from '@/components/layout/Footer'
import { PublicHeader } from '@/components/layout/PublicHeader'
import type { LayoutVariant } from '@/types/navigation.type'

export interface LayoutProps {
  variant: LayoutVariant
}

export const Layout = ({ variant }: LayoutProps) => (
  <div className="flex min-h-screen flex-col">
    {variant === 'app' ? <AppHeader /> : <PublicHeader />}
    <main className="flex-1">
      <Outlet />
    </main>
    <Footer />
  </div>
)
