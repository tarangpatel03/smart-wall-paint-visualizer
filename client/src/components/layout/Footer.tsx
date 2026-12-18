import { FooterColumn } from '@/components/layout/FooterColumn'
import { Logo } from '@/components/layout/Logo'
import { APP_NAME, APP_TAGLINE, FOOTER_DISCLAIMER } from '@/constants/app.constant'
import { FOOTER_COLUMNS } from '@/constants/navigation.constant'

export const Footer = () => (
  <footer className="border-t-[1.5px] border-line bg-surface">
    <div className="page-container pt-12 pb-10">
      <div className="flex flex-col justify-between gap-8 md:flex-row md:items-start md:gap-12">
        <div className="flex max-w-[340px] flex-col gap-3">
          <Logo />
          <p className="text-body-sm text-ink-soft">{APP_TAGLINE}</p>
        </div>
        <div className="flex flex-col gap-4 md:flex-row md:gap-16">
          {FOOTER_COLUMNS.map((column) => (
            <FooterColumn key={column.title} {...column} />
          ))}
        </div>
      </div>
      <div className="mt-8 mb-5 h-[1.5px] bg-line" />
      <div className="flex flex-col gap-2 text-caption text-ink-muted md:flex-row md:justify-between md:gap-6">
        <span>{FOOTER_DISCLAIMER}</span>
        <span>
          © {new Date().getFullYear()} {APP_NAME}
        </span>
      </div>
    </div>
  </footer>
)
