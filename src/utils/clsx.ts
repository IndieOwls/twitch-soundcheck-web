type ClassValue =
  | string
  | number
  | null
  | undefined
  | false
  | Record<string, boolean | null | undefined>

export function clsx(...args: ClassValue[]): string {
  const classes: string[] = []
  for (const arg of args) {
    if (!arg) continue
    if (typeof arg === 'string' || typeof arg === 'number') {
      classes.push(String(arg))
    } else if (typeof arg === 'object') {
      for (const key in arg) {
        if (arg[key]) classes.push(key)
      }
    }
  }
  return classes.join(' ')
}
