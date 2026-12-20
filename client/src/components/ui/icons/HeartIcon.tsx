import type { IconProps } from '@/types/icon.type'

export interface HeartIconProps extends IconProps {
  filled?: boolean
}

export const HeartIcon = ({ filled = false, className = 'size-5' }: HeartIconProps) => (
  <svg
    viewBox="0 0 24 24"
    fill={filled ? 'currentColor' : 'none'}
    stroke="currentColor"
    strokeWidth="1.75"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
    className={className}
  >
    <path d="M12 20s-7.5-4.6-7.5-10.2A4.3 4.3 0 0 1 12 7.1a4.3 4.3 0 0 1 7.5 2.7C19.5 15.4 12 20 12 20z" />
  </svg>
)
