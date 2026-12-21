import { ChevronDown, Menu, X } from 'lucide-react'

import { Logo } from '@/components/layout/Logo'
import { Button } from '@/components/ui/Button'
import { DropdownPanel } from '@/components/ui/DropdownPanel'
import { MenuLink } from '@/components/ui/MenuLink'
import { ADMIN_BACK_LINK, ADMIN_NAV_LINKS, ADMIN_ROLE_LABEL } from '@/constants/admin.constant'
import { MOCK_USER } from '@/constants/app.constant'
import { ROUTE_PATHS } from '@/constants/navigation.constant'
import { useActiveMenu } from '@/hooks/useActiveMenu'

export const AdminHeader = () => {
  const { activeMenu, toggleMenu, closeMenu } = useActiveMenu<'nav' | 'user'>()
  const isNavOpen = activeMenu === 'nav'
  const isUserOpen = activeMenu === 'user'

  return (
    <header className="relative z-30 flex h-16 items-center justify-between gap-4 border-b-[1.5px] border-line bg-surface px-4 md:px-8 xl:h-[72px] xl:px-10">
      <div className="relative flex items-center gap-3">
        <Button
          variant="outline"
          iconOnly
          className="xl:hidden"
          aria-label={isNavOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={isNavOpen}
          onClick={() => toggleMenu('nav')}
        >
          {isNavOpen ? <X className="stroke-2" /> : <Menu />}
        </Button>
        <span className="xl:hidden">
          <Logo />
        </span>
        <span className="hidden text-h4 font-bold text-ink-soft xl:inline">Admin panel</span>
        {isNavOpen && (
          <DropdownPanel onClose={closeMenu} widthClassName="w-60 left-0 right-auto!">
            {ADMIN_NAV_LINKS.map(({ label, to, icon: Icon, end }) => (
              <MenuLink key={to} to={to} end={end} onClick={closeMenu}>
                <Icon className="size-5 flex-none" />
                {label}
              </MenuLink>
            ))}
            <MenuLink to={ADMIN_BACK_LINK.to} onClick={closeMenu}>
              <ADMIN_BACK_LINK.icon className="size-5 flex-none" />
              {ADMIN_BACK_LINK.label}
            </MenuLink>
          </DropdownPanel>
        )}
      </div>
      <div className="relative flex items-center gap-3">
        <button
          type="button"
          aria-label="Account menu"
          aria-haspopup="menu"
          aria-expanded={isUserOpen}
          onClick={() => toggleMenu('user')}
          className="flex h-12 cursor-pointer items-center gap-2.5 rounded-2xl py-0 pr-2.5 pl-1 hover:bg-linen focus-visible:shadow-ring focus-visible:outline-none"
        >
          <span className="flex size-10 items-center justify-center rounded-xl bg-peach font-display text-body text-peach-ink shadow-[inset_4px_0_0_var(--color-peach-strip)]">
            {MOCK_USER.initials}
          </span>
          <span className="hidden text-body-sm font-bold md:inline">{MOCK_USER.name}</span>
          <ChevronDown className="size-4 text-ink-muted" />
        </button>
        {isUserOpen && (
          <DropdownPanel onClose={closeMenu} widthClassName="w-[240px]">
            <div className="mb-1 flex flex-col gap-0.5 border-b-[1.5px] border-line px-3 pt-2.5 pb-3">
              <b className="text-[15px] leading-5">{MOCK_USER.name}</b>
              <span className="text-caption text-ink-muted">
                {MOCK_USER.email} · {ADMIN_ROLE_LABEL}
              </span>
            </div>
            <MenuLink to={ADMIN_BACK_LINK.to} onClick={closeMenu}>
              <ADMIN_BACK_LINK.icon className="size-5 flex-none" />
              {ADMIN_BACK_LINK.label}
            </MenuLink>
            <MenuLink to={ROUTE_PATHS.auth} danger onClick={closeMenu}>
              Logout
            </MenuLink>
          </DropdownPanel>
        )}
      </div>
    </header>
  )
}
