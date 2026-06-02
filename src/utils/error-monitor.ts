interface ErrorMonitor {
  captureException(error: Error, context?: Record<string, unknown>): void
  captureMessage(message: string): void
}

let monitor: ErrorMonitor | null = null

/**
 * Initialize the error monitor at app startup.
 * Must be called once before any component uses it.
 */
export function initErrorMonitor() {
  if (monitor) return
  // No-op: error monitor is a stub that logs to console.
  // Replace with Sentry, GlitchTip, or your provider.
  console.info('[error-monitor] initialized (noop)')
  monitor = createNoopMonitor()
}

function createNoopMonitor(): ErrorMonitor {
  return {
    captureException(error: Error, context?: Record<string, unknown>) {
      console.error('[error-monitor]', error, context)
    },
    captureMessage(message: string) {
      console.log('[error-monitor]', message)
    },
  }
}

/** Get the shared error monitor instance. */
export function getErrorMonitor(): ErrorMonitor {
  if (!monitor) {
    monitor = createNoopMonitor()
  }
  return monitor
}

/** Convenience: capture an exception to the global monitor. */
export function captureException(error: Error, context?: Record<string, unknown>) {
  getErrorMonitor().captureException(error, context)
}
