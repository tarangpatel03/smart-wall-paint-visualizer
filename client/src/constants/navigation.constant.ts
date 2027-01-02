import type { FooterColumnItem, NavLinkItem, PageTitle } from "@/types";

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
  terms: "/terms",
  admin: "/admin",
  adminColours: "/admin/colours",
  adminPatterns: "/admin/patterns",
  adminUsers: "/admin/users",
  adminDesigns: "/admin/designs",
  adminSettings: "/admin/settings",
} as const;

export const PUBLIC_NAV_LINKS: NavLinkItem[] = [
  { label: "Home", to: ROUTE_PATHS.landing, end: true },
  { label: "Colour Library", to: ROUTE_PATHS.colourLibrary },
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
    title: "Legal",
    links: [{ label: "Terms and Privacy", to: ROUTE_PATHS.terms }],
  },
];

// Browser tab names. Pages not listed (the landing page) use the app's full name.
export const PAGE_TITLES: PageTitle[] = [
  { path: ROUTE_PATHS.auth, title: "Log in", registerTitle: "Sign up" },
  { path: ROUTE_PATHS.dashboard, title: "Dashboard" },
  { path: ROUTE_PATHS.upload, title: "Upload a photo" },
  { path: ROUTE_PATHS.wallSelection, title: "Select walls" },
  { path: ROUTE_PATHS.colourPreview, title: "Paint preview" },
  { path: ROUTE_PATHS.colourLibrary, title: "Colour Library" },
  { path: ROUTE_PATHS.howToUse, title: "How to Use" },
  { path: ROUTE_PATHS.terms, title: "Terms and Privacy" },
  { path: ROUTE_PATHS.admin, title: "Overview · Admin" },
  { path: ROUTE_PATHS.adminColours, title: "Colours · Admin" },
  { path: ROUTE_PATHS.adminPatterns, title: "Patterns · Admin" },
  { path: ROUTE_PATHS.adminUsers, title: "Users · Admin" },
  { path: ROUTE_PATHS.adminDesigns, title: "Saved designs · Admin" },
  { path: ROUTE_PATHS.adminSettings, title: "Settings · Admin" },
];
