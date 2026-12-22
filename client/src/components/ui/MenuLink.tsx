import type { ReactNode } from "react";
import { NavLink } from "react-router";

export interface MenuLinkProps {
  to: string;
  children: ReactNode;
  end?: boolean;
  danger?: boolean;
  className?: string;
  onClick?: () => void;
}

export const MenuLink = ({
  to,
  children,
  end,
  danger = false,
  className = "",
  onClick,
}: MenuLinkProps) => (
  <NavLink
    to={to}
    end={end}
    role="menuitem"
    onClick={onClick}
    className={({ isActive }) =>
      `flex h-11 w-full items-center gap-3 rounded-lg px-3 text-[15px] leading-5 hover:bg-linen focus-visible:shadow-ring focus-visible:outline-none ${
        danger
          ? "font-medium text-error"
          : isActive
            ? "bg-brand-50 font-bold text-brand-800"
            : "font-medium text-ink"
      } ${className}`
    }
  >
    {children}
  </NavLink>
);
