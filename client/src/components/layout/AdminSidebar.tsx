import { NavLink } from 'react-router'

import { Logo } from '@/components/layout/Logo'
import { ADMIN_BACK_LINK, ADMIN_NAV_LINKS } from '@/constants/admin.constant'

const linkBaseClassName =
  'flex h-12 items-center gap-3 rounded-xl px-3.5 text-[15px] leading-5 hover:bg-linen focus-visible:shadow-ring focus-visible:outline-none'

export const AdminSidebar = () => (
  <aside className="sticky top-0 hidden h-screen w-[264px] flex-none flex-col gap-6 border-r-[1.5px] border-line bg-surface px-4 py-5 xl:flex">
    <div className="flex h-12 items-center px-1.5">
      <Logo />
    </div>
    <nav aria-label="Admin" className="flex flex-1 flex-col gap-1">
      {ADMIN_NAV_LINKS.map(({ label, to, icon: Icon, end }) => (
        <NavLink
          key={to}
          to={to}
          end={end}
          className={({ isActive }) =>
            `${linkBaseClassName} ${isActive ? 'bg-linen font-bold text-ink' : 'font-medium text-ink-soft'}`
          }
        >
          <Icon className="size-5 flex-none" />
          <span className="flex-1">{label}</span>
        </NavLink>
      ))}
    </nav>
    <NavLink to={ADMIN_BACK_LINK.to} className={`${linkBaseClassName} border-t-[1.5px] border-line font-medium text-ink-soft`}>
      <ADMIN_BACK_LINK.icon className="size-5 flex-none" />
      {ADMIN_BACK_LINK.label}
    </NavLink>
  </aside>
)
