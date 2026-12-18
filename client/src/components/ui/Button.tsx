import type { ButtonHTMLAttributes } from 'react'

import type { ButtonSize, ButtonVariant } from '@/types/button.type'
import { getButtonClassName } from '@/utils/button.util'

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant
  size?: ButtonSize
  iconOnly?: boolean
}

export const Button = ({
  variant = 'primary',
  size = 'md',
  iconOnly = false,
  className = '',
  type = 'button',
  ...props
}: ButtonProps) => (
  <button type={type} className={`${getButtonClassName(variant, size, iconOnly)} ${className}`} {...props} />
)
