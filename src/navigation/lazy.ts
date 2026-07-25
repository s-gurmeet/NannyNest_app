/**
 * React Navigation lazy loader — defers requiring the module until first visit.
 * Usage: getComponent={lazyScreen(() => require('...').ScreenName)}
 */
export function lazyScreen<T>(loader: () => T): () => T {
  let cached: T | undefined;
  return () => {
    if (!cached) {
      cached = loader();
    }
    return cached;
  };
}
