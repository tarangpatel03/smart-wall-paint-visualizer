export interface NavLinkItem {
  label: string;
  to: string;
  end?: boolean;
}

export interface FooterColumnItem {
  title: string;
  links: NavLinkItem[];
}

export type LayoutVariant = "public" | "app";

export interface PageTitle {
  path: string;
  title: string;
  // Used instead on /auth?mode=register.
  registerTitle?: string;
}
