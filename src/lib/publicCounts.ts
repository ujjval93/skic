// A single cache entry per worker. Only use for public, non-personal totals.
export function publicCounts(load: () => Promise<[number, number]>, now = Date.now) {
  let pending: Promise<[number, number]> | undefined;
  let expires = 0;
  return () => {
    if (!pending || now() >= expires) {
      expires = Infinity;
      pending = load().then(
        counts => {
          expires = now() + 60_000;
          return counts;
        },
        error => {
          pending = undefined;
          throw error;
        },
      );
    }
    return pending;
  };
}
