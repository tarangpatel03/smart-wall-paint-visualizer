import { useState } from "react";

// Tracks which single dropdown menu is open, so opening one closes the other.
export const useActiveMenu = <T extends string>() => {
  const [activeMenu, setActiveMenu] = useState<T | null>(null);

  const toggleMenu = (menu: T) =>
    setActiveMenu((current) => (current === menu ? null : menu));
  const closeMenu = () => setActiveMenu(null);

  return { activeMenu, toggleMenu, closeMenu };
};
