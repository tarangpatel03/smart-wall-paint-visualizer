import { Logo } from "./Logo";
import { NavItem } from "./NavItem";
import { Button, DropdownPanel, MenuLink } from "@/components/ui";
import { ChevronDown, Menu, X } from "lucide-react";
import { useAuth } from "@/api";
import { APP_NAV_LINKS, ROUTE_PATHS } from "@/constants";
import { useActiveMenu } from "@/hooks";
import { getInitials } from "@/utils";

export const AppHeader = () => {
  const { user, logout } = useAuth();
  const { activeMenu, toggleMenu, closeMenu } = useActiveMenu<"nav" | "user">();
  const isNavOpen = activeMenu === "nav";
  const isUserOpen = activeMenu === "user";
  const name = user?.name ?? "";

  const handleLogout = () => {
    closeMenu();
    logout.mutate();
  };

  return (
    <header className="relative z-30 border-b-[1.5px] border-line bg-surface">
      <div className="page-container flex h-16 items-center justify-between gap-4 lg:h-[72px]">
        <div className="flex items-center gap-7">
          <Logo />
          <nav aria-label="Main" className="hidden items-center gap-1 lg:flex">
            {APP_NAV_LINKS.map((link) => (
              <NavItem key={link.to} {...link} />
            ))}
          </nav>
        </div>
        <div className="relative flex items-center gap-1.5">
          <button
            type="button"
            aria-label="Account menu"
            aria-haspopup="menu"
            aria-expanded={isUserOpen}
            onClick={() => toggleMenu("user")}
            className="flex h-12 cursor-pointer items-center gap-2.5 rounded-2xl py-0 pr-2.5 pl-1 hover:bg-linen focus-visible:shadow-ring focus-visible:outline-none"
          >
            <span className="flex size-10 items-center justify-center rounded-xl bg-peach font-display text-body text-peach-ink shadow-[inset_4px_0_0_var(--color-peach-strip)]">
              {getInitials(name)}
            </span>
            <span className="hidden text-body-sm font-bold md:inline">
              {name}
            </span>
            <ChevronDown className="size-4 text-ink-muted" />
          </button>
          <Button
            variant="outline"
            iconOnly
            className="lg:hidden"
            aria-label={isNavOpen ? "Close menu" : "Open menu"}
            aria-expanded={isNavOpen}
            onClick={() => toggleMenu("nav")}
          >
            {isNavOpen ? <X className="stroke-2" /> : <Menu />}
          </Button>
          {isUserOpen && (
            <DropdownPanel onClose={closeMenu} widthClassName="w-[230px]">
              <div className="mb-1 flex flex-col gap-0.5 border-b-[1.5px] border-line px-3 pt-2.5 pb-3">
                <b className="text-[15px] leading-5">{name}</b>
                <span className="text-caption text-ink-muted">
                  {user?.email}
                </span>
              </div>
              {user?.role === "admin" && (
                <MenuLink to={ROUTE_PATHS.admin} onClick={closeMenu}>
                  Admin panel
                </MenuLink>
              )}
              <MenuLink to={ROUTE_PATHS.auth} danger onClick={handleLogout}>
                Logout
              </MenuLink>
            </DropdownPanel>
          )}
          {isNavOpen && (
            <DropdownPanel onClose={closeMenu}>
              {APP_NAV_LINKS.map((link) => (
                <MenuLink key={link.to} to={link.to} onClick={closeMenu}>
                  {link.label}
                </MenuLink>
              ))}
            </DropdownPanel>
          )}
        </div>
      </div>
    </header>
  );
};
