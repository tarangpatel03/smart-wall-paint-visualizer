export interface ChevronDownIconProps {
  className?: string
}

export const ChevronDownIcon = ({ className = 'size-5' }: ChevronDownIconProps) => (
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
    <path d="M6 9l6 6 6-6" />
  </svg>
)
