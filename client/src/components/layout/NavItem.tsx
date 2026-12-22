import { NavLink } from "react-router";

import type { NavLinkItem } from "@/types";

export const NavItem = ({ label, to, end }: NavLinkItem) => (
  <NavLink
    to={to}
    end={end}
    className={({ isActive }) =>
      `inline-flex h-11 items-center rounded-xl px-3.5 text-[15px] leading-5 font-semibold hover:bg-linen focus-visible:shadow-ring focus-visible:outline-none ${
        isActive
          ? "bg-linen text-ink shadow-[inset_0_-3px_0_var(--color-clay-400)]"
          : "text-ink-soft"
      }`
    }
  >
    {label}
  </NavLink>
);
