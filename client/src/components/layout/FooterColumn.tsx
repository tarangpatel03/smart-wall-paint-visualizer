import { Link } from 'react-router'

import type { FooterColumnItem } from '@/types/navigation.type'

export const FooterColumn = ({ title, links }: FooterColumnItem) => (
  <div className="flex flex-col gap-1">
    <span className="px-3.5 pb-2 text-h6 tracking-[0.08em] text-ink-muted uppercase">{title}</span>
    {links.map((link) => (
      <Link
        key={link.to}
        to={link.to}
        className="inline-flex h-11 items-center rounded-xl px-3.5 text-[15px] leading-5 font-semibold text-ink-soft hover:bg-linen focus-visible:shadow-ring focus-visible:outline-none"
      >
        {link.label}
      </Link>
    ))}
  </div>
)
