import { Component, type ErrorInfo, type ReactNode } from 'react'
import { Container } from '../primitives/Container'
import { captureException } from '../../utils/error-monitor'
import * as styles from './ErrorBoundary.css'

interface Props {
  children: ReactNode
}

interface State {
  hasError: boolean
  error: Error | null
}

export class ErrorBoundary extends Component<Props, State> {
  state: State = { hasError: false, error: null }

  static getDerivedStateFromError(error: Error): State {
    return { hasError: true, error }
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error('ErrorBoundary caught:', error, info.componentStack)
    captureException(error, { componentStack: info.componentStack })
  }

  render() {
    if (this.state.hasError) return <ErrorFallback />
    return this.props.children
  }
}

function ErrorFallback() {
  return (
    <Container>
      <div className={styles.wrapper}>
        <h1 className={styles.heading}>Something went wrong</h1>
        <p className={styles.text}>An unexpected error occurred. Please try refreshing the page.</p>
      </div>
    </Container>
  )
}
