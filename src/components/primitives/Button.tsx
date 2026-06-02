import * as styles from './Button.css'
import { clsx } from '../../utils/clsx'

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'ghost'
}

export function Button({ variant = 'primary', className, ...props }: ButtonProps) {
  return (
    <button
      className={clsx(styles.button, variant === 'ghost' && styles.ghost, className)}
      {...props}
    />
  )
}
