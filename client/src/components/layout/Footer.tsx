import { useAuth } from "@/api";
import { FooterColumn } from "./FooterColumn";
import { Logo } from "./Logo";
import { APP_TAGLINE, FOOTER_COLUMNS, FOOTER_DISCLAIMER } from "@/constants";
import { useAppName } from "@/hooks";

export const Footer = () => {
  const appName = useAppName();
  const { user } = useAuth();
  // Log in and sign up mean nothing to someone already signed in.
  const columns = user
    ? FOOTER_COLUMNS.filter((column) => column.title !== "Account")
    : FOOTER_COLUMNS;

  return (
    <footer className="border-t-[1.5px] border-line bg-surface">
      <div className="page-container pt-12 pb-10">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-start md:gap-12">
          <div className="flex max-w-[340px] flex-col gap-3">
            <Logo />
            <p className="text-body-sm text-ink-soft">{APP_TAGLINE}</p>
          </div>
          <div className="flex flex-col gap-4 md:flex-row md:gap-16">
            {columns.map((column) => (
              <FooterColumn key={column.title} {...column} />
            ))}
          </div>
        </div>
        <div className="mt-8 mb-5 h-[1.5px] bg-line" />
        <div className="flex flex-col gap-2 text-caption text-ink-muted md:flex-row md:justify-between md:gap-6">
          <span>{FOOTER_DISCLAIMER}</span>
          <span>
            © {new Date().getFullYear()} {appName}
          </span>
        </div>
      </div>
    </footer>
  );
};
