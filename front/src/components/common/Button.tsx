import type { ReactNode } from 'react'
import { Link } from 'react-router'
import { ArrowRight } from 'lucide-react'
import './Button.css'

type ButtonVariant = 'primary' | 'outline' | 'white'
type ButtonSize = 'sm' | 'md' | 'lg'


interface ButtonProps {
  children: ReactNode
  to?: string
  variant?: ButtonVariant
  size?: ButtonSize
  knob?: boolean
  onClick?: () => void
}
export default function Button({
  children,
  to,
  variant = 'primary',
  size = 'md',
  knob = false,
  onClick
}: ButtonProps) {
  const className = `btn btn--${variant} btn--${size}`
  const content = (
    <>
      <span>{children}</span>
      {knob && (
        <span className='btn__knob' aria-hidden="true">
          {variant === 'white' && <ArrowRight size={16} />}
        </span>
      )}
    </>
  )
  if (to) {
    return (
      <Link to={to} className={className}>
        {content}
      </Link>
    )

  }

  return <button type='button' className={className} onClick={onClick}>{content}</button>
}