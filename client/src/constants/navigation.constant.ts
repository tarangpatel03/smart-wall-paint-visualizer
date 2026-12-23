import type { FooterColumnItem, NavLinkItem } from "@/types";

export const ROUTE_PATHS = {
  landing: "/",
  auth: "/auth",
  register: "/auth?mode=register",
  dashboard: "/dashboard",
  upload: "/upload",
  wallSelection: "/wall-selection/:projectId",
  colourPreview: "/colour-preview/:projectId",
  colourLibrary: "/colour-library",
  howToUse: "/how-to-use",
  admin: "/admin",
  adminColours: "/admin/colours",
  adminUsers: "/admin/users",
  adminDesigns: "/admin/designs",
  adminSettings: "/admin/settings",
} as const;

export const PUBLIC_NAV_LINKS: NavLinkItem[] = [
  { label: "Home", to: ROUTE_PATHS.landing, end: true },
  { label: "How to Use", to: ROUTE_PATHS.howToUse },
];

export const APP_NAV_LINKS: NavLinkItem[] = [
  { label: "Dashboard", to: ROUTE_PATHS.dashboard },
  { label: "Colour Library", to: ROUTE_PATHS.colourLibrary },
  { label: "How to Use", to: ROUTE_PATHS.howToUse },
];

export const FOOTER_COLUMNS: FooterColumnItem[] = [
  {
    title: "Product",
    links: [
      { label: "Colour Library", to: ROUTE_PATHS.colourLibrary },
      { label: "How to Use", to: ROUTE_PATHS.howToUse },
    ],
  },
  {
    title: "Account",
    links: [
      { label: "Log in", to: ROUTE_PATHS.auth },
      { label: "Sign up", to: ROUTE_PATHS.register },
    ],
  },
];
