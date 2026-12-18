import { Logo } from '@/components/layout/Logo'
import { NavItem } from '@/components/layout/NavItem'
import { Button } from '@/components/ui/Button'
import { ButtonLink } from '@/components/ui/ButtonLink'
import { DropdownPanel } from '@/components/ui/DropdownPanel'
import { CloseIcon } from '@/components/ui/icons/CloseIcon'
import { MenuIcon } from '@/components/ui/icons/MenuIcon'
import { MenuLink } from '@/components/ui/MenuLink'
import { PUBLIC_NAV_LINKS, ROUTE_PATHS } from '@/constants/navigation.constant'
import { useActiveMenu } from '@/hooks/useActiveMenu'

export const PublicHeader = () => {
  const { activeMenu, toggleMenu, closeMenu } = useActiveMenu<'nav'>()
  const isMenuOpen = activeMenu === 'nav'

  return (
    <header className="relative z-30 border-b-[1.5px] border-line bg-surface">
      <div className="page-container flex h-16 items-center justify-between gap-6 lg:h-[72px]">
        <Logo />
        <nav aria-label="Main" className="hidden items-center gap-1 lg:flex">
          {PUBLIC_NAV_LINKS.map((link) => (
            <NavItem key={link.to} {...link} />
          ))}
        </nav>
        <div className="relative flex items-center gap-2.5">
          <ButtonLink to={ROUTE_PATHS.auth} variant="ghost" className="hidden md:inline-flex">
            Log in
          </ButtonLink>
          <ButtonLink to={ROUTE_PATHS.register}>Sign up</ButtonLink>
          <Button
            variant="outline"
            iconOnly
            className="lg:hidden"
            aria-label={isMenuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={isMenuOpen}
            onClick={() => toggleMenu('nav')}
          >
            {isMenuOpen ? <CloseIcon /> : <MenuIcon />}
          </Button>
          {isMenuOpen && (
            <DropdownPanel onClose={closeMenu}>
              {PUBLIC_NAV_LINKS.map((link) => (
                <MenuLink key={link.to} to={link.to} end={link.end} onClick={closeMenu}>
                  {link.label}
                </MenuLink>
              ))}
              <MenuLink to={ROUTE_PATHS.auth} onClick={closeMenu} className="md:hidden">
                Log in
              </MenuLink>
            </DropdownPanel>
          )}
        </div>
      </div>
    </header>
  )
}
