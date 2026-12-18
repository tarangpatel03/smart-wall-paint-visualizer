import { NavItem } from '@/components/layout/NavItem'
import type { FooterColumnItem } from '@/types/navigation.type'

export const FooterColumn = ({ title, links }: FooterColumnItem) => (
  <div className="flex flex-col gap-1">
    <span className="px-3.5 pb-2 text-h6 tracking-[0.08em] text-ink-muted uppercase">{title}</span>
    {links.map((link) => (
      <NavItem key={link.to} {...link} />
    ))}
  </div>
)
