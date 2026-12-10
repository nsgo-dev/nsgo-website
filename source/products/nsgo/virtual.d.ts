declare module 'virtual:nsgo-website/benchmarks' {
  /** The results by desktop, for those measured. */
  export const results: Partial<Record<import('./lib/benchmark-results').DesktopId, import('./lib/benchmark-results').Results>>;
}
