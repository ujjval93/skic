// Keep both endpoints reachable without allocating a button for every page.
export function pageWindow(page: number, total: number): (number | null)[] {
  if (total <= 5) return Array.from({ length: total }, (_, i) => i + 1);
  const center = Math.min(total - 2, Math.max(3, page));
  const pages: (number | null)[] = [1];
  if (center > 3) pages.push(null);
  pages.push(center - 1, center, center + 1);
  if (center < total - 2) pages.push(null);
  pages.push(total);
  return pages;
}
