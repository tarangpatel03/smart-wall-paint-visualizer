export interface MenuIconProps {
  className?: string
}

export const MenuIcon = ({ className = 'size-5' }: MenuIconProps) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
    className={className}
  >
    <path d="M4 7h16M4 12h16M4 17h16" />
  </svg>
)
