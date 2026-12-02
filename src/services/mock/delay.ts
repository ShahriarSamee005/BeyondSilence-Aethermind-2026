/** Fake network/"analyzing" latency for mock services. */
export function delay(ms: number) {
  return new Promise<void>((resolve) => setTimeout(resolve, ms));
}
