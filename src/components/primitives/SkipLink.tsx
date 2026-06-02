import * as styles from './SkipLink.css'

export const SkipLink = ({
  href = '#main-content',
  children,
}: {
  href?: string
  children: React.ReactNode
}) => {
  return (
    <a href={href} className={styles.skipLink}>
      {children}
    </a>
  )
}
