/** Small helpers shared across the app. */

export function assertNever(value) {
  throw new Error(`Unexpected value: ${String(value)}`)
}
