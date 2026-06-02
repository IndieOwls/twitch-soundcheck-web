import * as styles from './Card.css'
import { clsx } from '../../utils/clsx'

interface CardProps {
  children: React.ReactNode
  className?: string
}

export function Card({ children, className }: CardProps) {
  return <div className={clsx(styles.card, className)}>{children}</div>
}
